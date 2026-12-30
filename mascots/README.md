# Mascots: Rosepetal and Cubit

The sources of the two mascots. How and when to use them is in the guide: `/en/mascots/` (`guide/src/content/guide/en/mascots.mdx`). The finished files are in `guide/public/downloads/mascots/`.

| Folder | What it holds |
| --- | --- |
| `blender/` | The scripts that build both models and their expressions, and the one that renders them |
| `cubit-web/` | Cubit for websites: Three.js, 52 gestures, 7 walks |

## Rebuild the models

Needs Python 3.13 with `pip install bpy==5.3.1`. No Blender installation is needed.

```bash
cd mascots/blender
PYTHON=/path/to/python ./build.sh            # about a minute: out/cubit.blend and out/rosepetal.blend
/path/to/python render.py out/cubit.blend out/cubit 1000 48 12 6 12.5 .2 celebrate
```

- `cubit.py` and `rosepetal.py` (with `lib.py`) build the base models from code.
- `../cubit-web/modelo/preparar_web.py` adds Cubit's eyelids, special eyes, beaks and props, and joins the pieces for the web model.
- `cubit_expressions.py` and `rosepetal_expressions.py` add one timeline frame per expression, with a marker of the same name.
- `cubit_poses.json` holds Cubit's poses, taken from the web gestures by `cubit_poses.mjs`. To add an expression, add its gesture and second to `cubit_expressions.json` and run that script.

After a change, copy both .blend files and the new renders to `guide/public/downloads/mascots/`, and add the expression to `guide/src/mascots.ts`.

Object names and code comments are in Spanish, as the models were made.
