// The pages of AisPagination: the current one, how many, and the list of numbers and ellipses reka-ui gives ours.
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export type PaginationItem = { type: 'page'; value: number } | { type: 'ellipsis' }
export const [usePagination, providePagination] = createContext<{
  page: Ref<number>
  pageCount: ComputedRef<number>
  items: ComputedRef<PaginationItem[]>
  disabled: Ref<boolean>
  go: (page: number) => void
}>('AisPagination')

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i)
/** reka-ui's page range: the current page with `siblingCount` on each side, the first and last with `showEdges`. */
export function pageRange(current: number, count: number, siblings: number, edges: boolean): (number | '...')[] {
  const left = Math.max(current - siblings, 1)
  const right = Math.min(current + siblings, count)
  if (edges) {
    const items = Math.min(2 * siblings + 5, count) - 2
    const leftDots = left > 3 && Math.abs(count - items) > 2 && Math.abs(left - 1) > 2
    const rightDots = right < count - 2 && Math.abs(count - items) > 2 && Math.abs(count - right) > 2
    if (!leftDots && rightDots) return [...range(1, items), '...', count]
    if (leftDots && !rightDots) return [1, '...', ...range(count - items + 1, count)]
    if (leftDots && rightDots) return [1, '...', ...range(left, right), '...', count]
    return range(1, count)
  }
  const items = siblings * 2 + 1
  if (count < items) return range(1, count)
  if (current <= siblings + 1) return range(1, items)
  if (count - current <= siblings) return range(count - items + 1, count)
  return range(left, right)
}
