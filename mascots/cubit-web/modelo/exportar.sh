#!/bin/bash
# cubit-base.blend (mascots/blender/build.sh) -> cubit.glb ready for the web. PYTHON: a Python with bpy 5.3.1.
set -eo pipefail; cd "$(dirname "$0")"; o="${MASCOTS_OUT:-$PWD/../../blender/out}"
"${PYTHON:-python3}" preparar_web.py "$o/cubit-base.blend" "$o" | grep PIEZA
g="npx gltf-transform"; $g prune "$o/cubit_web_sin_comprimir.glb" "$o/a.glb" >/dev/null; $g weld "$o/a.glb" "$o/a.glb" >/dev/null
$g meshopt "$o/a.glb" ../cubit.glb --level medium --quantize-position 12 --quantize-normal 8 --quantize-color 16 | tail -1; rm "$o/a.glb"
