#!/bin/bash
# Rebuilds both mascots from their scripts: base models, then the expressions as timeline frames.
# Needs a Python with bpy 5.3.1 (pip install bpy==5.3.1, Python 3.13): PYTHON=/path/to/python ./build.sh
# Results in out/: rosepetal.blend and cubit.blend, the two files the guide serves.
set -eo pipefail; cd "$(dirname "$0")"; py="${PYTHON:-python3}"; export MASCOTS_OUT="${MASCOTS_OUT:-$PWD/out}"; mkdir -p "$MASCOTS_OUT"; o="$MASCOTS_OUT"
"$py" cubit.py -- 400 8 hero & c=$!
"$py" rosepetal.py -- 400 8 hero 1 & r=$!
wait $c; wait $r
"$py" ../cubit-web/modelo/preparar_web.py "$o/cubit-base.blend" "$o"        # eyelids, special eyes, beaks and props
"$py" cubit_expressions.py "$o/cubit-base.blend" "$o/cubit_web.blend" cubit_poses.json "$o/cubit.blend"
"$py" rosepetal_expressions.py "$o/rosepetal-base.blend" "$o/rosepetal.blend"
ls -la "$o"/rosepetal.blend "$o"/cubit.blend
