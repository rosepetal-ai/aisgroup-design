import { createContext } from '../primitive'

/** Inside AisCommandList a separator is a line of PrimeVue's list; outside it, an element of its own. */
export const [useCommandList, provideCommandList] = createContext<true>('AisCommandList')
