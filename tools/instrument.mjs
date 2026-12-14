// Collect facts only on paths the compiled program actually executes.
// Insertions are kept on the same source line for useful diagnostics.
import probes from "./probes.hpp";
const field = (node, key) => node?.childForFieldName(key);
function names(node) {
  if (!node) return [];
  if (node.type === "identifier") return [node.text];
  if (node.type === "structured_binding_declarator")
    return node.namedChildren.flatMap(names);
  if (node.type === "reference_declarator") return names(node.lastNamedChild);
  if (node.type === "function_declarator") return []; // could be a prototype
  return names(field(node, "declarator"));
}
function declarations(node) {
  const vars = [];
  for (const d of node.namedChildren) {
    if (d.type === "init_declarator") vars.push(...names(d));
    // Common default-initialized standard containers are safe to read.
    else if (
      /\b(?:vector|unique_ptr|shared_ptr|string)\b/.test(
        field(node, "type")?.text,
      ) &&
      d.type === "identifier"
    )
      vars.push(d.text);
  }
  return vars;
}
export function instrument(parser, src, token, base = 0, header = false) {
  const tree = parser.parse(src),
    points = [],
    edits = [];
  function add(offset, s) {
    edits.push([offset, s]);
  }
  function snap(at, node, locals, fn, action) {
    const id = base + points.length;
    const code = node.text.split("\n")[0].trim().slice(0, 130);
    points.push({ line: node.startPosition.row + 1, fn, action, code });
    const vars = [...new Set(locals.filter((v) => !v.startsWith("?")))].slice(
      -18,
    );
    const allocation = code.match(
      /\b([a-zA-Z_]\w*)\s*=\s*new\s+(?:int|double|float|long|short|char|bool)\s*[({]/,
    );
    const release = code.match(/^delete\s+([a-zA-Z_]\w*)\s*;/);
    let changes = "";
    if (allocation && vars.includes(allocation[1]))
      changes = "::corelab_trace::track(" + allocation[1] + ",true);";
    if (release && vars.includes(release[1]))
      changes = "::corelab_trace::track(" + release[1] + ",false);";
    add(
      at,
      " ::corelab_trace::start(" +
        id +
        ");" +
        changes +
        vars
          .map((v) => '::corelab_trace::watch("' + v + '",' + v + ");")
          .join("") +
        "::corelab_trace::end(); ",
    );
  }
  function body(block, locals, fn) {
    const scope = [...locals];
    for (const item of block.namedChildren) stmt(item, scope, fn);
  }
  function branch(sub, locals, fn) {
    if (!sub) return;
    if (sub.type === "compound_statement") return body(sub, locals, fn);
    if (sub.type === "else_clause")
      return branch(sub.lastNamedChild, locals, fn);
    add(sub.startIndex, "{");
    stmt(sub, [...locals], fn);
    add(sub.endIndex, "}");
  }
  function stmt(node, locals, fn) {
    const type = node.type;
    if (type === "declaration") {
      const next = declarations(node);
      locals.push(...next);
      for (const n of node.namedChildren)
        if (n.type === "identifier" && !next.includes(n.text))
          locals.push("?" + n.text);
      snap(node.endIndex, node, locals, fn, "declare");
    } else if (type === "expression_statement") {
      const set = node.text.match(/^([a-zA-Z_]\w*)\s*=(?!=)/);
      const read = node.text.match(/^(?:std::)?cin\s*>>\s*([a-zA-Z_]\w*)\s*;/);
      const name = (set || read)?.[1];
      if (name && locals.includes("?" + name)) locals.push(name);
      snap(node.endIndex, node, locals, fn, "execute");
    } else if (type === "compound_statement") body(node, locals, fn);
    else if (
      [
        "return_statement",
        "break_statement",
        "continue_statement",
        "throw_statement",
      ].includes(type)
    ) {
      snap(node.startIndex, node, locals, fn, type.split("_")[0]);
    } else if (type === "if_statement") {
      snap(node.startIndex, node, locals, fn, "check");
      branch(field(node, "consequence"), locals, fn);
      branch(field(node, "alternative"), locals, fn);
      snap(node.endIndex, node, locals, fn, "resume");
    } else if (
      [
        "for_statement",
        "for_range_loop",
        "while_statement",
        "do_statement",
      ].includes(type)
    ) {
      const init = field(node, "initializer");
      const vars = init ? declarations(init) : names(field(node, "declarator"));
      const inner = field(node, "body");
      if (!inner) return;
      const scope = [...locals, ...vars];
      add(inner.startIndex, "{");
      snap(inner.startIndex, node, scope, fn, "loop");
      stmt(inner, scope, fn);
      add(inner.endIndex, "}");
      snap(node.endIndex, node, locals, fn, "done");
    } else if (type === "try_statement") {
      for (const sub of node.namedChildren) {
        const part = sub.type === "catch_clause" ? field(sub, "body") : sub;
        if (part?.type === "compound_statement") body(part, locals, fn);
      }
    }
  }
  for (const def of tree.rootNode.descendantsOfType("function_definition")) {
    const block = field(def, "body");
    if (
      block?.type !== "compound_statement" ||
      /\b(constexpr|consteval|constinit)\b/.test(def.text.split("{")[0])
    )
      continue;
    const decl = field(def, "declarator");
    const fn = field(decl, "declarator")?.text || "function";
    const params =
      field(decl, "parameters")?.namedChildren.flatMap((n) =>
        names(field(n, "declarator")),
      ) || [];
    snap(block.startIndex + 1, block, params, fn, "enter");
    body(block, params, fn);
    if (block.lastNamedChild?.type !== "return_statement")
      snap(block.endIndex - 1, block.lastChild, [], fn, "exit");
  }
  tree.delete();
  let result = header ? "" : probes.replaceAll("@TRACE@", token) + "\n",
    last = 0;
  for (const [at, change] of edits.sort((a, b) => a[0] - b[0])) {
    result += src.slice(last, at) + change;
    last = at;
  }
  return { code: result + src.slice(last), points };
}
export function decode(output, token, points) {
  const chunks = output.split(token);
  let io = chunks.shift(),
    limited = false;
  const events = [];
  for (const piece of chunks) {
    if (piece.startsWith("limit")) {
      limited = true;
      break;
    }
    const end = piece.indexOf("@END@");
    if (end < 0) continue;
    const [id, ...values] = piece.slice(0, end).split("|");
    const point = points[Number(id)];
    if (!point) continue;
    const variables = values.map((pair) => {
      const [name, address, kind, target, value = ""] = pair.split("~");
      return {
        name,
        address,
        kind,
        target,
        value: value.replace(/%([a-f0-9]{2})/gi, (_, s) =>
          String.fromCharCode(parseInt(s, 16)),
        ),
      };
    });
    events.push({ ...point, variables, io: io.slice(-2048) });
    io += piece.slice(end + 6);
  }
  return { events, limited, output: io.slice(0, 8000) };
}
