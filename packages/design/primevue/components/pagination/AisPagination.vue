<script setup lang="ts">
// The package's Pagination on PrimeVue's Paginator: numbered pages under a table. v-model:page (from 1), `total`
// items, `itemsPerPage`, `siblingCount` and `showEdges` as ours; the slot gets the current page.
import Paginator from 'primevue/paginator'
import { computed, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { pageRange, providePagination, type PaginationItem } from './context'

const props = withDefaults(
  defineProps<{ page?: number; defaultPage?: number; total?: number; itemsPerPage: number; siblingCount?: number; showEdges?: boolean; disabled?: boolean; class?: HTMLAttributes['class'] }>(),
  { page: undefined, defaultPage: 1, total: 0, siblingCount: 2, showEdges: false, disabled: false, class: undefined },
)
const emit = defineEmits<{ 'update:page': [value: number] }>()
const inner = ref(props.defaultPage)
const page = computed(() => props.page ?? inner.value)
const pageCount = computed(() => Math.max(1, Math.ceil(props.total / props.itemsPerPage)))
const items = computed<PaginationItem[]>(() => pageRange(page.value, pageCount.value, props.siblingCount, props.showEdges).map((v) => (v === '...' ? { type: 'ellipsis' } : { type: 'page', value: v })))
function go(p: number) {
  if (props.disabled) return
  const to = Math.min(Math.max(p, 1), pageCount.value)
  inner.value = to
  emit('update:page', to)
}
providePagination({ page, pageCount, items, disabled: toRef(props, 'disabled'), go })
</script>

<template>
  <Paginator
    unstyled
    always-show
    :rows="itemsPerPage"
    :total-records="total"
    :first="(page - 1) * itemsPerPage"
    :pt="{ paginatorContainer: { 'data-slot': 'pagination', 'aria-label': 'pagination', class: cn('mx-auto flex w-full justify-center', props.class) }, root: { class: 'contents' } }"
    @page="(e: { page: number }) => go(e.page + 1)"
  >
    <template #container>
      <slot :page="page" :page-count="pageCount" />
    </template>
  </Paginator>
</template>
