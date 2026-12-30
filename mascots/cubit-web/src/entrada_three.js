import { crearMotor } from './motor_three.js'; import { montarCubit as m } from './cubit.js';
export const montarCubit = (caja, o) => m(caja, { crearMotor, ...o });
export { NOMBRES } from './gestos.js'; export { NOMBRES_ANDARES } from './andares.js';
