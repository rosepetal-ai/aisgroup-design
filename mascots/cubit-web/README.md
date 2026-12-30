# Cubit for websites

`montarCubit(box, { modelo })` puts Cubit on the top edge of `box`, the element that contains the text field (not the field itself).

```js
const later = window.requestIdleCallback || ((f) => setTimeout(f, 300)); // Safari may not have it
later(async () => {
  try {
    const [{ montarCubit }, modelo] = await Promise.all([
      import('/cubit/cubit-three.js'),
      fetch('/cubit/cubit.glb').then((r) => r.arrayBuffer()),
    ]);
    const cubit = montarCubit(document.querySelector('#question-box'), { modelo, alto: 112 });
    cubit.haz('celebra');      // one gesture; the whole list is in cubit.gestos
    cubit.estado('piensa');    // repeats a gesture while the answer arrives
    cubit.estado(null);        // and ends it
    // cubit.destruir() when the view closes
  } catch { /* no WebGL or no model: the page stays the same, without Cubit */ }
});
```

**Options:** `alto` (height in px, 112), `fps` (30), `siesta` (seconds without activity before it sleeps, 45), `pausa` ([min, max] seconds between gestures, [2, 5]), `campo` (the field, when it is not the first one in the box), `extras` ({ GESTOS, EFECTOS, FORMAS } of your own, without touching this folder).

**Calls:** `haz(gesture)`, `estado(gesture | null)`, `ve(px, walk)`, `duerme()`, `haciendo()`, `gestos`, `destruir()`. Calling `estado()` again with the same name does not restart it.

**Gestures that go with an app:** in a loop with `estado()`: `piensa` (thinks), `busca` (searches), `escanea` (scans), `teclea` (types), `espera` (waits), `repara` (repairs). Once with `haz()`: `acierto` (success), `fallo` (failure), `informa` (reports), `foto` (takes a photo), `idea`, `celebra` (celebrates).

**Walks for `ve()`:** `normal`, `prisa` (hurry), `saltitos` (hops), `puntillas` (tiptoe), `marcha` (march), `contoneo` (sway), `cansado` (tired).

## What the page needs

- Free space above the box: about 150 px for Cubit and up to 175 px for signs and jumps. The box and the elements around it cannot clip at the top (`overflow: hidden`).
- `escanea` throws its light on the field and is made for one 60 to 70 px tall.
- It works under a strict CSP (no `unsafe-inline`, no `unsafe-eval`). The field is an `input` or a `textarea`; it does not follow `contenteditable` editors.
- It stays still when the system asks for reduced motion.

The words it reacts to are in `PALABRAS`, in each file of `src/gestos/`. They are read in the browser and neither stored nor sent.

## Work on it

`npm ci`, then `npm run build` writes `dist/` (the two files to integrate) and `prueba.html` (a test page in one file).

- `src/cubit.js`: the walk, the gaze and the events. `src/gestos/`: the gestures by group. `src/andares.js`: the walks.
- `modelo/exportar.sh` rebuilds `cubit.glb` from the `cubit-base.blend` that `../blender/build.sh` leaves in `../blender/out/`.
- `npm test` checks the gestures without a browser. The rest of `pruebas/` needs Chrome, or the path of another Chromium in `CHROME_PATH`: `integracion` (events, focus, several Cubits), `recorte` (nothing is cut off) and `vista` (a sheet of frames).

`cubit-three.js` includes three.js and meshoptimizer, both under the MIT licence.
