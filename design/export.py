"""Export one selectable object per hardware group after building machine.py."""

import bpy
import os
from pathlib import Path

out = Path(os.environ.get("CORELAB_OUT", "/tmp/corelab-art"))
bpy.ops.object.select_all(action="DESELECT")
for group in bpy.context.scene.collection.children:
    if not group.objects:
        continue
    for obj in group.objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = group.objects[0]
    bpy.ops.object.convert(target="MESH")
    # Convert per-instance materials to data slots before joining.
    for obj in bpy.context.selected_objects:
        mats = [s.material for s in obj.material_slots]
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        for slot, material in zip(obj.material_slots, mats):
            slot.link = "DATA"
            slot.material = material
    bpy.ops.object.join()
    merged = bpy.context.active_object
    merged.name = group.name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.ops.object.select_all(action="DESELECT")
bpy.ops.export_scene.gltf(
    filepath=str(out / "corelab.glb"),
    export_format="GLB",
    export_cameras=False,
    export_lights=False,
    export_animations=False,
    export_texcoords=False,
    export_extras=False,
)
print("Exported", [o.name for o in bpy.context.scene.objects if o.type == "MESH"])
