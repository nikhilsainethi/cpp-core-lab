import probes from "./probes.hpp";
import scheduler from "./threads.hpp";
import { decode } from "./instrument.mjs";

const field = (node, key) => node?.childForFieldName(key);
const line = (node) => node.startPosition.row + 1;
const identifier = /^[A-Za-z_]\w*$/;
const ns = "::corelab_threads::";
const pause = " co_await std::suspend_always{}; ";
const srcName = (node) => field(node, "declarator")?.text;
function checked(node, text) {
  if (!identifier.test(text))
    throw Error("Line " + line(node) + " needs a simple name in thread mode.");
  return text;
}
function declarations(node) {
  return node.childrenForFieldName("declarator").map((d) => {
    const decl = d.type === "init_declarator" ? field(d, "declarator") : d;
    const name = decl.type === "identifier" ? decl.text : srcName(decl);
    return {
      node: d,
      name,
      value: field(d, "value") || field(d, "parameters"),
    };
  });
}
function params(decl) {
  const p = field(decl, "parameters");
  return (p?.namedChildren || [])
    .map((n) => field(n, "declarator")?.text.match(/\w+$/)?.[0])
    .filter(Boolean);
}
// Replacements refer to the syntax tree of the user's program. Rebuilding
// inner spans first keeps source locations stable even for nested lambdas.
function patch(node, changes) {
  let last = node.startIndex,
    out = "";
  for (const [child, text] of changes) {
    out +=
      node.text.slice(
        last - node.startIndex,
        child.startIndex - node.startIndex,
      ) + text;
    last = child.endIndex;
  }
  return out + node.text.slice(last - node.startIndex);
}
const accesses = (node) =>
  new Set(node.descendantsOfType("identifier").map((x) => x.text));
const isThread = (t) => /^(?:std::)?thread$/.test(t);
const isMutex = (t) => /^(?:std::)?mutex$/.test(t);
const isGuard = (t) =>
  /^(?:std::)?(?:lock_guard|unique_lock|scoped_lock)(?:<.*>)?$/.test(t);
function localInfo(node, global = false) {
  const t = field(node, "type")?.text || "";
  if (isThread(t) || isMutex(t) || isGuard(t)) return [];
  return declarations(node)
    .filter(
      (d) =>
        d.name &&
        identifier.test(d.name) &&
        d.value?.type !== "lambda_expression" &&
        (global ||
          d.value ||
          /vector|atomic|string|shared_ptr|unique_ptr/.test(t)),
    )
    .map((d) => ({ name: d.name, atomic: /atomic/.test(t) }));
}
function visible(locals) {
  return Array.from(new Map(locals.map((v) => [v.name, v])).values()).slice(
    -16,
  );
}
function emitPoint(
  location,
  action,
  locals,
  read = [],
  written = [],
  extra = "",
) {
  const used = new Set(read),
    writes = new Set(written);
  const vars = visible(locals)
    .map(({ name }) => {
      const mode = writes.has(name) ? "w" : used.has(name) ? "r" : "-";
      return ns + 'watch("' + mode + name + '",' + name + ");";
    })
    .join("");
  return (
    " " +
    ns +
    "begin(" +
    location +
    ',"' +
    action +
    '");' +
    vars +
    extra +
    "::corelab_trace::end();" +
    pause
  );
}
// Assign one disjoint line range per translation unit (including headers).
// The scheduler fits the encoded position in its ordinary integer line field.
const STRIDE = 65536;
function topLevel(root) {
  return root.namedChildren.flatMap((n) =>
    /^preproc_if/.test(n.type) ? topLevel(n) : [n],
  );
}
export function prepareWorkers(parser, files) {
  const workers = new Set(),
    locks = new Set(),
    helpers = new Set(),
    meta = new Map();
  for (const [file, src] of Object.entries(files)) {
    const tree = parser.parse(src);
    try {
      const headers = [],
        globals = [],
        functions = [];
      for (const n of topLevel(tree.rootNode)) {
        if (n.type === "preproc_include")
          headers.push(field(n, "path").text.slice(1, -1));
        if (
          n.type === "declaration" &&
          field(n, "declarator")?.type !== "function_declarator"
        )
          globals.push(...localInfo(n, true));
        if (n.type === "function_definition") {
          const name = srcName(field(n, "declarator"));
          if (name && identifier.test(name)) {
            functions.push({
              name,
              first: n.startPosition.row + 1,
              last: n.endPosition.row + 1,
            });
            if (field(n, "type")?.text === "void") helpers.add(name);
          }
        }
      }
      for (const d of tree.rootNode.descendantsOfType("declaration")) {
        const t = field(d, "type")?.text;
        if (isMutex(t)) for (const v of declarations(d)) locks.add(v.name);
        if (isThread(t))
          for (const { value } of declarations(d)) {
            const name = value?.namedChildren[0]?.text.trim();
            if (name && identifier.test(name)) workers.add(name);
          }
      }
      meta.set(file, { globals, headers, functions });
    } finally {
      tree.delete();
    }
  }
  const mapped = {};
  const paths = Object.keys(files);
  for (const [index, file] of paths.entries()) {
    const seen = new Set();
    function imported(name) {
      if (seen.has(name) || !meta.has(name)) return [];
      seen.add(name);
      const { globals, headers } = meta.get(name);
      return [...headers.flatMap(imported), ...globals];
    }
    mapped[file] = {
      workers,
      locks,
      helpers,
      file,
      offset: index * STRIDE,
      globals: imported(file),
      functions: meta.get(file).functions,
    };
  }
  return mapped;
}
export function threadedSource(
  parser,
  src,
  token,
  schedule = 0,
  project = null,
) {
  const line = (node) => (project?.offset || 0) + node.startPosition.row + 1;
  const point = (node, ...rest) => emitPoint(line(node), ...rest);

  const tree = parser.parse(src);
  try {
    const top = tree.rootNode;
    const globals =
      project?.globals ||
      top.namedChildren
        .filter((n) => n.type === "declaration")
        .flatMap((n) => localInfo(n, true));
    const workers = new Set(project?.workers),
      locks = new Set(project?.locks);
    for (const d of top.descendantsOfType("declaration")) {
      const type = field(d, "type")?.text;
      if (isMutex(type)) for (const v of declarations(d)) locks.add(v.name);
      if (!isThread(type)) continue;
      for (const { value } of declarations(d)) {
        const arg = value?.namedChildren[0]?.text.trim();
        if (arg && identifier.test(arg)) workers.add(arg);
      }
    }
    // A direct void helper can suspend in another file (e.g. a mutex wait).
    // Its caller keeps the same simulated worker until the helper returns.
    const coroutine = (name) => workers.has(name) || project?.helpers.has(name);
    function lambda(node, outer) {
      const block = field(node, "body"),
        decl = field(node, "declarator");
      const captures = field(node, "captures").text;
      const vars = accesses(block);
      const captured = outer.filter(
        (v) =>
          vars.has(v.name) &&
          (/^\[\s*[&=]/.test(captures) ||
            new RegExp("\\b" + v.name + "\\b").test(captures)),
      );
      const args = params(decl).map((name) => ({ name }));
      const head = captures + (decl ? decl.text.replace(/->.*$/, "") : "()");
      return (
        head +
        " -> " +
        ns +
        "task " +
        body(block, [...globals, ...captured, ...args], true)
      );
    }
    function body(block, outer, entry = false) {
      const locals = [...outer],
        changes = [];
      for (const child of block.namedChildren) {
        if (child.type === "comment") continue;
        changes.push([child, statement(child, locals)]);
      }
      const code = patch(block, changes);
      return entry
        ? "{" +
            point(block, "enter", outer) +
            code.slice(1, -1) +
            " co_return; }"
        : code;
    }
    function nested(sub, locals) {
      if (sub.type === "compound_statement") return body(sub, locals);
      if (sub.type === "else_clause")
        return "else " + nested(sub.lastNamedChild, locals);
      return "{" + statement(sub, [...locals]) + "}";
    }
    function locker(name, node) {
      checked(node, name);
      return (
        " while(!" +
        ns +
        "acquire(" +
        name +
        "," +
        line(node) +
        ',"' +
        name +
        '")){' +
        pause +
        "} " +
        pause
      );
    }
    function statement(node, locals) {
      const text = node.text,
        t = node.type,
        l = line(node);
      if (t === "compound_statement") return body(node, locals);
      if (t === "declaration") {
        const type = field(node, "type")?.text;
        if (isMutex(type)) return text.replace(type, ns + "mutex");
        if (isThread(type)) {
          const changes = [[field(node, "type"), ns + "thread"]];
          for (const { node: d, name, value } of declarations(node)) {
            if (!value || !value.namedChildCount)
              throw Error(
                "Line " + (l % STRIDE) + " needs a thread handle and worker.",
              );
            checked(node, name);
            const embedded = value.namedChildren.filter(
              (n) => n.type === "lambda_expression",
            );
            const args = patch(
              value,
              embedded.map((n) => [n, lambda(n, locals)]),
            );
            changes.push([
              d,
              name + "(" + l + ',"' + name + '",' + args.slice(1, -1) + ")",
            ]);
          }
          return patch(node, changes) + pause;
        }
        if (isGuard(type)) {
          const [{ name, value }] = declarations(node);
          const lock = value?.text.slice(1, -1).trim();
          if (!locks.has(lock))
            throw Error(
              "Line " + (l % STRIDE) + " needs one named std::mutex per guard.",
            );
          return (
            locker(lock, node) +
            ns +
            "guard " +
            checked(node, name) +
            "{" +
            lock +
            "," +
            l +
            ',"' +
            lock +
            '"};'
          );
        }
        const lambdas = node.namedChildren.flatMap((n) =>
          n.type === "init_declarator" &&
          field(n, "value")?.type === "lambda_expression"
            ? [field(n, "value")]
            : [],
        );
        if (lambdas.length)
          return patch(
            node,
            lambdas.map((n) => [n, lambda(n, locals)]),
          );
        const before = accesses(node);
        locals.push(...localInfo(node));
        return text + point(node, "declare", locals, before);
      }
      if (t === "expression_statement") {
        const call = text.match(
          /^([A-Za-z_]\w*)\s*\.\s*(join|lock|unlock)\s*\(\s*\)\s*;/,
        );
        if (call) {
          const [, name, op] = call;
          if (op === "lock") return locker(name, node);
          if (op === "unlock")
            return (
              ns + "release(" + name + "," + l + ',"' + name + '");' + pause
            );
          return (
            "while(!" +
            ns +
            "joining(" +
            name +
            "," +
            l +
            ',"' +
            name +
            '")){' +
            pause +
            "}" +
            pause
          );
        }
        const callee = field(node.firstNamedChild, "function")?.text;
        if (
          callee &&
          coroutine(callee) &&
          !locals.some((v) => v.name === callee)
        ) {
          return (
            "{ auto corelab_child=" +
            text +
            " while(true){corelab_child.frame.resume();if(corelab_child.frame.done()){corelab_child.frame.destroy(); break;}" +
            pause +
            "}" +
            point(node, "execute", locals) +
            "}"
          );
        }
        if (/^(?:std::)?this_thread::yield\s*\(/.test(text))
          return point(node, "yield", locals);
        const reads = accesses(node);
        // Expose the load/store window of common non-atomic increments without
        // ever running a native C++ data race.
        const update = text.match(
          /^(?:(\+\+|--)\s*(\w+)|(\w+)\s*(\+\+|--))\s*;$/,
        );
        const compound = text.match(/^(\w+)\s*([+\-*/])=\s*(.+);$/s);
        const explicit = text.match(/^(\w+)\s*=\s*\1\s*([+\-*/])\s*(.+);$/s);
        const modify = compound || explicit;
        const name = update?.[2] || update?.[3] || modify?.[1];
        if (name && visible(locals).some((v) => v.name === name && !v.atomic)) {
          const operation = update
            ? (update[1] || update[4])[0] + " 1"
            : modify[2] + " (" + modify[3] + ")";
          const preview = ns + 'watch("-snapshot",corelab_read);';
          return (
            "{auto corelab_read=" +
            name +
            ";" +
            point(node, "read", locals, reads, [], preview) +
            name +
            "=corelab_read " +
            operation +
            ";" +
            point(node, "write", locals, [], [name], preview) +
            "}"
          );
        }
        const target =
          text.match(
            /^(\w+)\s*(?:=(?!=)|\.(?:push_back|pop_back|emplace_back|clear|store|fetch_add|fetch_sub|reset|exchange)\s*\()/,
          )?.[1] || name;
        const atomic = visible(locals).some(
          (v) => v.atomic && reads.has(v.name),
        );
        return (
          text +
          point(
            node,
            atomic
              ? "atomic"
              : /\b(cout|printf|puts)\b/.test(text)
                ? "output"
                : "execute",
            locals,
            reads,
            target ? [target] : [],
          )
        );
      }
      if (
        [
          "for_statement",
          "while_statement",
          "for_range_loop",
          "do_statement",
        ].includes(t)
      ) {
        const inner = field(node, "body"),
          init = field(node, "initializer");
        const scope = [
          ...locals,
          ...(init?.type === "declaration" ? localInfo(init) : []),
        ];
        const cond = field(node, "condition");
        return patch(node, [
          [
            inner,
            "{" +
              point(node, "loop", scope, cond ? accesses(cond) : []) +
              nested(inner, scope) +
              "}",
          ],
        ]);
      }
      if (t === "if_statement") {
        const cond = field(node, "condition");
        return (
          point(node, "check", locals, accesses(cond)) +
          patch(
            node,
            ["consequence", "alternative"]
              .map((k) => field(node, k))
              .filter(Boolean)
              .map((n) => [n, nested(n, locals)]),
          )
        );
      }
      if (t === "return_statement") {
        const val = text.slice(6, -1).trim();
        return (val ? ns + "status=(" + val + ");" : "") + " co_return;";
      }
      if (
        [
          "break_statement",
          "continue_statement",
          "comment",
          "using_declaration",
        ].includes(t)
      )
        return text;
      throw Error(
        "Line " +
          (l % STRIDE) +
          " uses " +
          t.replaceAll("_", " ") +
          ". Try a loop, an if block or a direct worker statement.",
      );
    }
    const changes = [];
    let main = false;
    for (const item of topLevel(top)) {
      if (
        item.type === "preproc_include" &&
        /[<"](thread|mutex)[>"]/.test(item.text)
      ) {
        changes.push([item, "\n"]);
        continue;
      }
      if (item.type === "declaration" && isMutex(field(item, "type")?.text)) {
        changes.push([
          item,
          item.text.replace(field(item, "type").text, ns + "mutex"),
        ]);
        continue;
      }
      if (
        item.type === "declaration" &&
        field(item, "declarator")?.type === "function_declarator" &&
        coroutine(srcName(field(item, "declarator")))
      ) {
        changes.push([field(item, "type"), ns + "task"]);
        continue;
      }
      if (item.type !== "function_definition") continue;
      const decl = field(item, "declarator"),
        name = srcName(decl);

      const block = field(item, "body");
      const args = params(decl).map((name) => ({ name }));
      if (name !== "main" && !coroutine(name)) {
        // A value-returning helper executes synchronously in the caller's
        // current slot. Show entry, statements and return without suspending.
        if (
          !project ||
          !block ||
          /\b(constexpr|consteval)\b/.test(item.text.split("{")[0])
        )
          continue;
        const local = [...globals, ...args];
        const sync = (n, a, read = []) =>
          point(n, a, local, read).slice(0, -pause.length);
        const inside = [];
        for (const child of block.namedChildren) {
          if (child.type === "return_statement")
            inside.push([
              child,
              sync(child, "return", accesses(child)) + child.text,
            ]);
          else if (
            child.type === "declaration" ||
            child.type === "expression_statement"
          ) {
            if (child.type === "declaration") local.push(...localInfo(child));
            inside.push([
              child,
              child.text + sync(child, "execute", accesses(child)),
            ]);
          }
        }
        const content = patch(block, inside);
        changes.push([block, "{" + sync(block, "enter") + content.slice(1)]);
        continue;
      }
      const signature = name === "main" ? "corelab_main()" : decl.text;
      if (name === "main") main = true;
      changes.push([
        item,
        (item.text.trimStart().startsWith("inline ") ? "inline " : "") +
          ns +
          "task " +
          signature +
          body(block, [...globals, ...args], true),
      ]);
    }
    if (!main && !project)
      throw Error("Add an int main() function to start the thread simulation.");
    const mode = [0, 1, 2].includes(schedule) ? schedule : 0;
    const file = project?.file || "main.cpp";
    const prelude = file.endsWith(".hpp")
      ? ""
      : probes.replaceAll("@TRACE@", token) + "\n" + scheduler + "\n";
    return (
      prelude +
      '#line 1 "' +
      file +
      '"\n' +
      patch(top, changes) +
      (main
        ? "\nint main(){return " + ns + "run(corelab_main()," + mode + ");}\n"
        : "")
    );
  } finally {
    tree.delete();
  }
}

// Lamport vector clocks establish causal ordering for creation, completion,
// joins and mutex handoffs. A serial replay alone does not establish an edge.
export function threadTrace(output, token, paths = ["main.cpp"]) {
  const trace = decode(output, token, { "-1": {} });
  const threads = [],
    clocks = [],
    locks = new Map(),
    history = new Map(),
    memory = new Map();
  const fresh = () => Array(9).fill(0);
  const sync = (clock, other) =>
    other?.forEach((v, i) => (clock[i] = Math.max(clock[i], v)));
  const add = (id, name) => {
    threads[id] = {
      id,
      name,
      status: "ready",
      core: id === 0 ? 0 : (id - 1) % 2,
    };
    clocks[id] = fresh();
  };
  add(0, "main");
  // Show a location in shared memory only if at least two distinct
  // execution frames actually reference its address in this recording.
  const participants = new Map();
  for (const { variables } of trace.events) {
    for (const v of variables.slice(2)) {
      if (v.name === "-snapshot") continue;
      if (!participants.has(v.address)) participants.set(v.address, new Set());
      participants.get(v.address).add(variables[0].address);
    }
  }
  let races = 0;
  for (const event of trace.events) {
    const [meta, resource, ...vars] = event.variables;
    const id = Number(meta.address),
      target = Number(meta.value),
      action = meta.kind,
      file = paths[Math.floor(Number(meta.target) / STRIDE)],
      line = Number(meta.target) % STRIDE;
    const label = resource.value;
    const t = threads[id],
      clock = clocks[id];
    const lock = locks.get(label) || {
      name: label,
      owner: null,
      clock: fresh(),
    };
    if (action === "lock") sync(clock, lock.clock);
    if (action === "join") sync(clock, clocks[target]);
    clock[id]++;
    t.status = "ready";
    if (action === "spawn") {
      add(target, label);
      sync(clocks[target], clock);
    }
    if (action === "waitJoin") t.status = "join " + label;
    if (action === "finish") t.status = "done";
    if (action === "blocked") t.status = "wait " + label;
    if (action === "lock") {
      lock.owner = id;
      locks.set(label, lock);
    }
    if (action === "unlock") {
      lock.owner = null;
      lock.clock = [...clock];
      for (const task of threads)
        if (task.status === "wait " + label) task.status = "ready";
    }
    const conflicts = [];
    const accesses = [];
    for (const v of vars) {
      const mode = v.name[0];
      v.name = v.name.slice(1);
      if (
        v.name === "snapshot" &&
        mode === "-" &&
        ["read", "write"].includes(action) &&
        v === vars.at(-1)
      ) {
        t.snapshot = v.value;
        continue;
      }
      if (!memory.has(v.address))
        memory.set(v.address, { ...v, seen: new Set() });
      const cell = memory.get(v.address);
      cell.value = v.value;
      cell.seen.add(id);
      if (mode === "-") continue;
      accesses.push(v.name);
      if (v.kind === "atomic") continue;
      const log = history.get(v.address) || [];
      for (const prev of log) {
        if (
          prev.id === id ||
          (mode === "r" && prev.mode === "r") ||
          prev.tick <= clock[prev.id]
        )
          continue;
        conflicts.push({
          name: v.name,
          thread: threads[prev.id].name,
          line: prev.line,
          file: prev.file,
        });
      }
      // Retain the last read and last write from each thread.
      history.set(v.address, [
        ...log.filter((p) => p.id !== id || p.mode !== mode),
        { mode, id, line, file, tick: clock[id] },
      ]);
    }
    if (action === "write") delete t.snapshot;
    if (conflicts.length) races++;
    const visible = [...memory.values()]
      .filter((v) => participants.get(v.address)?.size > 1)
      .slice(-12);
    Object.assign(event, {
      line,
      file,
      action,
      fn: t.name,
      variables: vars,
      id,
      label,
      target,
      accesses,
      conflicts,
      races,
      threads: threads.map((task) => ({ ...task })),
      locks: [...locks.values()].map(({ name, owner }) => ({ name, owner })),
      shared: visible.map(({ name, value, address, kind, seen }) => ({
        name,
        value,
        address,
        kind,
        shared: seen.size > 1,
      })),
    });
  }
  return { ...trace, threaded: true, races };
}
