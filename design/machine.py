"""Original CoreLab workstation. Run in an empty Blender 4.3 session.
The named collections are also the pickable regions of the web model.
"""

import bpy, bmesh, math, json, os
from math import sin, cos, pi
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path

out = Path(os.environ.get("CORELAB_OUT", "/tmp/corelab-art"))
out.mkdir(exist_ok=True, parents=True)
scene = bpy.context.scene
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for collection in list(bpy.data.collections):
    bpy.data.collections.remove(collection)
for db in (bpy.data.materials, bpy.data.meshes, bpy.data.curves):
    for item in list(db):
        if not item.users:
            db.remove(item)


def rgb(h):
    def convert(x):
        return ((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92

    return tuple(convert(int(h[i : i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


def mat(name, h, metal=0, rough=0.32, emit=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = rgb(h)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = rgb(h)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    if emit:
        p.inputs["Emission Color"].default_value = rgb(h)
        p.inputs["Emission Strength"].default_value = emit
    return m


shell = mat("Porcelain", "fff6e6", 0.10, 0.27)
cream = mat("Ivory enamel", "e6dac2", 0.08, 0.3)
slate = mat("Slate", "273448", 0.34)
ink = mat("Graphite", "111827", 0.24)
black = mat("Rubber", "0a101c", 0.03, 0.5)
glass = mat("Display", "0c1d29", 0.1, 0.22)
visor = mat("Visor", "07101c", 0.4, 0.18)
al = mat("Nickel", "b7c8d2", 0.78, 0.23)
bronze = mat("Brass", "edaa46", 0.72, 0.28)
orange = mat("Tangerine", "ff5208", 0.15, 0.27)
apricot = mat("Sunrise", "ff922e", 0.13)
darkOrange = mat("Burnt orange", "c6380f", 0.2)
aqua = mat("Seafoam", "21c3b6", 0.26, 0.3)
pcb = mat("PCB", "14515d", 0.18, 0.4)
edge = mat("Board edge", "0b343e", 0.3)
trace = mat("Trace", "368487", 0.5)
jade = mat("Memory", "119187", 0.26)
led = mat("Activity", "43ffe2", 0.1, 0.26, 3)
gold = mat("Pilot", "ff9a27", 0.16, 0.24, 2.5)
white = mat("Silkscreen", "f9f2d8", 0.07)
groups = {}
for name in ["deck", "monitor", "keys", "chip", "ram", "bot", "eyes", "socket"]:
    groups[name] = bpy.data.collections.new(name)
    scene.collection.children.link(groups[name])
group = "deck"
cache = {}
origin = Matrix.Identity(4)


def at(pos=(0, 0, 0), rot=0):
    global origin
    origin = Matrix.Translation(Vector(pos)) @ Matrix.Rotation(rot, 4, "Z")


def place(name, mesh, material, p, angle=(0, 0, 0)):
    ob = bpy.data.objects.new(name, mesh)
    groups[group].objects.link(ob)
    ob.location = p
    ob.rotation_euler = angle
    ob.matrix_world = origin @ ob.matrix_basis
    if not mesh.materials:
        mesh.materials.append(material)
    ob.material_slots[0].link = "OBJECT"
    ob.material_slots[0].material = material
    return ob


def solid(kind, name, material, p, dim, r=0, angle=(0, 0, 0), n=3):
    key = kind, dim, r, n
    if key not in cache:
        bm = bmesh.new()
        if kind == "box":
            bmesh.ops.create_cube(bm, size=1)
            bmesh.ops.scale(bm, vec=Vector(dim), verts=list(bm.verts))
        elif kind == "cyl":
            bmesh.ops.create_cone(
                bm,
                cap_ends=True,
                segments=n,
                radius1=dim[0],
                radius2=dim[0],
                depth=dim[1],
            )
        else:
            bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1)
            bmesh.ops.scale(bm, vec=Vector(dim), verts=list(bm.verts))
        bm.to_mesh(mesh := bpy.data.meshes.new(name))
        bm.free()
        if kind != "box":
            for f in mesh.polygons:
                f.use_smooth = kind == "ball" or len(f.vertices) == 4
        cache[key] = mesh
    o = place(name, cache[key], material, p, angle)
    if r:
        b = o.modifiers.new("Edge highlights", "BEVEL")
        b.width = r
        b.segments = n if kind == "box" else 3
        b.harden_normals = True
        b.limit_method = "ANGLE"
        b.angle_limit = 0.55
    return o


def box(p, dim, m, r=0.015, a=(0, 0, 0), n=3, name="Case"):
    return solid("box", name, m, p, dim, r, a, n)


def cyl(p, r, d, m, axis="z", edge=0.008, n=24):
    return solid(
        "cyl",
        "Machined",
        m,
        p,
        (r, d),
        edge,
        {"x": (0, pi / 2, 0), "y": (pi / 2, 0, 0), "z": (0, 0, 0)}[axis],
        n,
    )


def ball(p, xyz, m):
    return solid("ball", "Soft", m, p, xyz)


def wire(points, m, r=0.012):
    c = bpy.data.curves.new("Wire", "CURVE")
    c.dimensions = "3D"
    c.bevel_resolution = 2
    c.bevel_depth = r
    line = c.splines.new("POLY")
    line.points.add(len(points) - 1)
    for pt, v in zip(line.points, points):
        pt.co = (*v, 1)
    return place("Wire", c, m, (0, 0, 0))


fontfile = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
font = bpy.data.fonts.load(fontfile) if os.path.isfile(fontfile) else bpy.data.fonts[0]


def text(s, p, size, m, front=False):
    c = bpy.data.curves.new("Legend", "FONT")
    c.body = s
    c.font = font
    c.size = size
    c.align_x = "CENTER"
    c.align_y = "CENTER"
    c.extrude = 0.002
    return place("Legend", c, m, p, (pi / 2 if front else 0, 0, 0))


def screw(x, y, z):
    cyl((x, y, z), 0.084, 0.032, al)
    for sign in [1, -1]:
        box((x, y, z + 0.017), (0.103, 0.022, 0.003), ink, 0, (0, 0, sign * pi / 4))


def cap(x, y, h, r=0.137):
    cyl((x, y, h / 2 + 0.04), r, h, slate, edge=0.015)
    cyl((x, y, h + 0.045), r * 0.93, 0.045, al)
    cyl((x, y, h + 0.069), r * 0.68, 0.007, cream, edge=0)
    box((x, y, h + 0.074), (r * 1.17, 0.018, 0.006), al, 0)


def post(x, y):
    cyl((x, y, -0.415), 0.24, 0.22, black, edge=0.055)


# A layered, radiused base and controller board.
W, D = 8.8, 4.95
for x in [-3.85, 3.85]:
    for y in [-1.94, 1.94]:
        post(x, y)
box((0, 0, -0.27), (W - 0.25, D - 0.22, 0.3), slate, 0.14, n=6)
box((0, 0, -0.145), (W, D, 0.36), shell, 0.15, n=7)
box((0, 0, 0.018), (W - 0.15, D - 0.16, 0.139), edge, 0.065, n=4)
box((0, 0, 0.068), (W - 0.22, D - 0.23, 0.082), pcb, 0.04, n=4)
for x in [-4.04, 4.04]:
    for y in [-2.09, 2.09]:
        cyl((x, y, 0.115), 0.166, 0.026, bronze)
        screw(x, y, 0.134)
for side in (-1, 1):
    for j in range(12):
        box(
            (side * 4.403, -1.42 + j * 0.142, -0.135),
            (0.01, 0.079, 0.117),
            slate,
            0.004,
        )
for j in range(14):
    box((-3.73 + 0.127 * j, -2.479, -0.14), (0.066, 0.009, 0.109), slate, 0.003)
for j in range(4):
    box((2.65 + 0.25 * j, -2.474, -0.13), (0.162, 0.036, 0.1), ink, 0.016)
    box(
        (2.65 + 0.25 * j, -2.498, -0.13),
        (0.093, 0.023, 0.047),
        led if j < 3 else gold,
        0.009,
    )
text("CORELAB    /    01", (-1.04, -2.485, -0.137), 0.174, ink, True)
# Copper routes on the PCB. Keep-out zones under sockets are intentional.
for j in range(8):
    x = -3.94 + 0.076 * j
    wire(
        [
            (x, 1.9, 0.114),
            (x, -0.29 - j * 0.076, 0.114),
            (x + 0.61, -0.9 - j * 0.076, 0.114),
            (-2.9, -0.9 - j * 0.076, 0.114),
        ],
        trace,
        0.012,
    )
    y = -2.19 + j * 0.073
    wire(
        [
            (-2.84, y, 0.114),
            (-0.65 + j * 0.08, y, 0.114),
            (-0.16 + j * 0.08, y + 0.49, 0.114),
            (0.05 + j * 0.08, -0.94, 0.114),
        ],
        trace if j % 3 else bronze,
        0.013,
    )
    wire(
        [
            (1.16 + j * 0.085, -0.74, 0.114),
            (1.16 + j * 0.085, -1.3 - j * 0.085, 0.114),
            (1.61 + j * 0.085, -1.75 - j * 0.085, 0.114),
            (3.72, -1.75 - j * 0.085, 0.114),
        ],
        trace,
        0.013,
    )
    cyl((3.72, -1.75 - j * 0.085, 0.117), 0.026, 0.01, bronze, edge=0, n=10)
for j in range(6):
    wire(
        [
            (-0.7 - j * 0.079, 0.9, 0.116),
            (-0.7 - j * 0.079, 0.29 - j * 0.08, 0.116),
            (-0.32 - j * 0.079, -0.09 - j * 0.08, 0.116),
            (0.05, -0.09 - j * 0.08, 0.116),
        ],
        bronze if j % 2 else trace,
        0.017,
    )
    wire(
        [
            (1.2, 0.13 - j * 0.139, 0.118),
            (1.79, 0.13 - j * 0.139, 0.118),
            (2.32, 0.66 - j * 0.139, 0.118),
            (3.5, 0.66 - j * 0.139, 0.118),
        ],
        trace if j % 2 else bronze,
        0.014,
    )
for j in range(3):
    cap(-3.87, 0.07 + 0.37 * j, 0.32 + 0.05 * j)
for j in range(4):
    cap(2.66 + 0.36 * j, 1.76, 0.32 if j % 2 else 0.53)
for x, y in [(-0.65, -1.1), (-0.68, -1.42), (1.82, 1.28), (2.12, 1.28)]:
    cap(x, y, 0.24, 0.113)
for j in range(6):
    x = 2.08 + 0.3 * j
    box((x, -1.56, 0.145), (0.179, 0.111, 0.06), al)
    box((x, -1.56, 0.18), (0.098, 0.11, 0.038), ink)
for j in range(11):
    x = -3.8 + j * 0.31
    box((x, 2.06, 0.16), (0.245, 0.16, 0.1), bronze)
    box((x, 2.06, 0.203), (0.127, 0.16, 0.05), ink)
for j in range(3):
    cyl((-3.84, -1.02 - j * 0.26, 0.15), 0.076, 0.09, black)
    cyl((-3.84, -1.02 - j * 0.26, 0.202), 0.055, 0.056, led if j != 1 else gold)
group = "socket"
for x in [0.38, 1.27]:
    box((x, -2.275, 0.09), (0.717, 0.69, 0.411), al, 0.064)
    box((x, -2.625, 0.09), (0.605, 0.028, 0.319), black, 0.014)
    box((x, -2.646, 0.13), (0.518, 0.024, 0.096), aqua, 0.009)
    for i in range(4):
        box((x - 0.171 + 0.114 * i, -2.654, 0.084), (0.054, 0.02, 0.025), bronze, 0.003)


# Processor and removable memory.
group = "chip"
at((0.565, -0.635, 0.115))
box((0, 0, 0.066), (2.06, 1.935, 0.124), ink, 0.052)
for side in [-1, 1]:
    for i in range(15):
        t = -0.788 + i * 0.1125
        box((t, side * 0.971, 0.142), (0.063, 0.191, 0.113), bronze, 0.014)
        box((side * 1.023, t, 0.142), (0.182, 0.063, 0.113), bronze, 0.014)
box((0, 0, 0.177), (1.946, 1.816, 0.232), slate, 0.062)
box((0, 0, 0.278), (1.748, 1.65, 0.1), al, 0.047)
box((0, 0, 0.352), (1.623, 1.532, 0.15), darkOrange, 0.064)
box((0, 0, 0.432), (1.603, 1.522, 0.147), orange, 0.071, n=6)
text("C++", (0, 0.022, 0.509), 0.75, shell)
for side in [-1, 1]:
    for s in [-1, 1]:
        cyl((0.672 * side, 0.634 * s, 0.509), 0.039, 0.012, apricot, edge=0.003)
group = "ram"
for bank in range(2):
    at((2.693 + bank * 0.876, 0.05, 0.113))
    box((0, 0, 0.108), (0.493, 2.736, 0.214), black, 0.054)
    box((0, 0, 0.234), (0.26, 2.587, 0.155), al, 0.027)
    box((0, 0, 0.779), (0.15, 2.438, 1.09), jade, 0.037)
    for i in range(4):
        y = -0.87 + i * 0.568
        for side in [-1, 1]:
            box((side * 0.096, y, 0.764), (0.084, 0.46, 0.626), ink, 0.021)
            for j in range(5):
                for z in [0.427, 1.1]:
                    box(
                        (side * 0.091, y - 0.18 + j * 0.088, z),
                        (0.039, 0.051, 0.087),
                        bronze,
                        0.004,
                    )
    box((0, 0, 1.29), (0.224, 2.535, 0.177), aqua, 0.051)
    box((0, 0, 1.381), (0.127, 2.366, 0.052), led, 0.021)
    for s in [-1, 1]:
        box(
            (0, s * 1.312, 0.377), (0.361, 0.176, 0.571), cream, 0.039, (s * 0.18, 0, 0)
        )
        box((0, s * 1.384, 0.64), (0.37, 0.222, 0.143), shell, 0.031)
# Cathode-ray console and matching keyboard.
group = "monitor"
at((-1.991, 0.797, 0.113), 0.132)


def projectPoint(x, y, z):
    return list(origin @ Vector((x, y, z)))


screen = [
    projectPoint(x, -0.892, z)
    for x, z in [(-1.32, 2.455), (1.32, 2.455), (-1.32, 0.965)]
]
box((0, 0.07, 0.098), (2.787, 1.624, 0.192), ink, 0.081)
box((0, 0.09, 0.245), (2.66, 1.591, 0.29), cream, 0.103, n=5)
box((0, 0.779, 1.511), (3.20, 1.10, 2.30), darkOrange, 0.282, n=8)
box((0, 0.461, 1.538), (3.50, 1.659, 2.641), orange, 0.309, n=9)
box((0, -0.219, 1.538), (3.557, 1.067, 2.706), cream, 0.241, n=9)
box((0, -0.453, 1.558), (3.575, 0.826, 2.717), shell, 0.252, n=9)
box((0, -0.81, 1.69), (3.168, 0.244, 2.014), slate, 0.119, n=7)
box((0, -0.875, 1.69), (3.024, 0.135, 1.895), black, 0.067, n=7)
box((0, -0.91, 1.69), (2.887, 0.087, 1.78), glass, 0.043, n=7)
screen = [
    projectPoint(x, -0.958, z)
    for x, z in [(-1.315, 2.46), (1.315, 2.46), (-1.315, 0.92)]
]
for i in range(10):
    box((-1.396 + 0.103 * i, -0.869, 0.47), (0.051, 0.026, 0.19), slate, 0.012)
for j in range(8):
    box((1.753, 0.104 + 0.111 * j, 1.873), (0.035, 0.058, 0.966), darkOrange, 0.017)
for i in range(16):
    box((-1.01 + i * 0.135, 0.56, 2.856), (0.067, 0.679, 0.039), darkOrange, 0.016)
box((1.156, -0.863, 0.481), (0.633, 0.094, 0.255), ink, 0.041)
box((1.156, -0.936, 0.481), (0.52, 0.135, 0.17), orange, 0.042)
cyl((0.624, -0.883, 0.484), 0.067, 0.055, edge, "y")
cyl((0.624, -0.922, 0.484), 0.046, 0.031, led, "y")
text("CL – 01", (0.037, -0.879, 0.484), 0.163, slate, True)
group = "keys"
at((-2.096, -1.37, 0.12), 0.094)
box((0, 0, 0.066), (2.772, 1.164, 0.132), ink, 0.062)
box((0, 0, 0.157), (2.82, 1.18, 0.177), cream, 0.078)
box((0, 0, 0.236), (2.668, 1.024, 0.06), slate, 0.03)
for j in range(4):
    for i in range(11):
        if j == 0 and 3 < i < 8:
            continue
        space = j == 0 and i == 3
        m = (
            orange
            if (i == 10 and j < 3 or i == 0 and j == 3 or space)
            else (al if i == 0 or i == 10 or j == 0 else shell)
        )
        x = 0.237 * (i - 5) + (2 * 0.237 if space else 0)
        box(
            (x, (j - 1.5) * 0.24, 0.303 + j * 0.012),
            (1.153 if space else 0.205, 0.202, 0.128),
            m,
            0.032,
        )
# Bit, the lab guide.
group = "bot"
at((1.077, 1.403, 0.116), 0.253)
for s in (1, -1):
    x = s * 0.35
    box((x, -0.107, 0.134), (0.505, 0.68, 0.255), ink, 0.116, n=6)
    box((x, -0.143, 0.222), (0.517, 0.639, 0.255), shell, 0.114, n=6)
    cyl((x, 0, 0.395), 0.165, 0.349, slate)
box((0, 0, 0.734), (1.039, 0.789, 0.88), shell, 0.252, n=8)
box((0, -0.384, 0.754), (0.55, 0.089, 0.301), slate, 0.044)
for i in range(3):
    box(
        (-0.14 + i * 0.14, -0.44, 0.754),
        (0.08, 0.039, 0.168),
        led if i < 2 else gold,
        0.017,
    )
cyl((0, 0, 1.196), 0.265, 0.327, ink)
# Ball joints and a raised hand.
for s in (-1, 1):
    ball((s * 0.515, 0, 0.92), (0.201, 0.204, 0.23), ink)
    wire(
        [(s * 0.53, 0, 0.938), (s * 0.827, -0.098, 0.737 if s < 0 else 0.929)],
        al,
        0.126,
    )
    ball((s * 0.846, -0.099, 0.748 if s < 0 else 0.94), (0.167, 0.161, 0.167), orange)
ball((-0.834, -0.23, 0.601), (0.198, 0.231, 0.249), shell)
wire([(0.84, -0.09, 0.917), (1.084, -0.23, 1.299)], ink, 0.114)
ball((1.075, -0.231, 1.326), (0.204, 0.18, 0.201), shell)
for x, z in [(1.188, 1.522), (1.036, 1.542), (0.91, 1.389)]:
    ball((x, -0.236, z), (0.087, 0.123, 0.139), shell)
box((0, 0.009, 1.718), (1.591, 1.224, 1.226), shell, 0.349, n=10)
box((0, -0.455, 1.718), (1.39, 0.481, 0.95), ink, 0.23, n=9)
box((0, -0.575, 1.718), (1.26, 0.267, 0.809), visor, 0.129, n=8)
for s in [-1, 1]:
    cyl((s * 0.791, 0, 1.706), 0.406, 0.16, ink, "x", 0.064, 36)
    cyl((s * 0.896, 0, 1.706), 0.38, 0.178, orange, "x", 0.071, 36)
    cyl((s * 0.991, 0, 1.706), 0.201, 0.024, apricot, "x", 0.011, 32)
    cyl((s * 1.012, 0, 1.706), 0.118, 0.044, slate, "x", 0.019, 24)
cyl((0.214, 0.097, 2.329), 0.143, 0.125, slate)
wire([(0.214, 0.097, 2.355), (0.326, 0.097, 2.676)], slate, 0.039)
ball((0.326, 0.097, 2.69), (0.134, 0.134, 0.134), orange)
group = "eyes"
for s in [-1, 1]:
    ball((s * 0.289, -0.716, 1.778), (0.076, 0.031, 0.147), led)
    box((s * 0.447, -0.708, 1.597), (0.103, 0.031, 0.042), orange, 0.015)
wire(
    [
        (0.117 * cos(a * pi / 12), -0.735, 1.627 - 0.076 * sin(a * pi / 12))
        for a in range(13)
    ],
    led,
    0.022,
)

# Camera, softbox lights and projected interactive anchors.
at()
scene.render.engine = "CYCLES"
scene.cycles.samples = int(os.getenv("SAMPLES", "76"))
scene.cycles.use_denoising = False
scene.cycles.max_bounces = 5
scene.render.resolution_x = int(os.getenv("WIDTH", "1920"))
scene.render.resolution_y = round(scene.render.resolution_x * 0.55)
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get("Background")
bg.inputs[0].default_value = (0.77, 0.85, 1, 1)
bg.inputs[1].default_value = 0.53


def point(obj, target):
    obj.rotation_euler = (
        (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    )


def softbox(name, p, color, power, size):
    l = bpy.data.lights.new(name, "AREA")
    l.shape = "DISK"
    l.size = size
    l.energy = power
    l.color = color
    ob = bpy.data.objects.new(name, l)
    scene.collection.objects.link(ob)
    ob.location = p
    point(ob, (0, 0, 1))


softbox("Key", (-4, -5, 8), (1, 0.83, 0.66), 845, 6)
softbox("Fill", (6, -3, 6), (0.64, 0.79, 1), 438, 6)
softbox("Edge", (-2, 4, 7), (0.86, 0.96, 1), 870, 4)
cam = bpy.data.cameras.new("Ortho")
cam.type = "ORTHO"
cam.ortho_scale = 12.46
ob = bpy.data.objects.new("Ortho", cam)
scene.collection.objects.link(ob)
scene.camera = ob
target = Vector((0, 0, 1.12))
ob.location = target + Vector((6.6, -15, 9.1))
point(ob, target)
bpy.context.view_layer.update()


def project(p):
    v = world_to_camera_view(scene, ob, Vector(p))
    return [round(v.x * 100, 3), round((1 - v.y) * 100, 3)]


points = {
    "screen": [project(p) for p in screen],
    "cpu": project((0.565, -0.635, 0.64)),
    "ram": project((3.57, -0.22, 1.51)),
    "keys": project((-2.1, -1.4, 0.55)),
    "output": project((-3.48, -0.23, 1.72)),
    "bot": project((1.27, 0.725, 1.884)),
}
(out / "anchors.json").write_text(json.dumps(points))
print("Components", len(scene.objects), points)
bpy.ops.wm.save_as_mainfile(filepath=str(out / "CoreLab.blend"), compress=True)
