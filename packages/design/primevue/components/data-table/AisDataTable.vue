<script setup lang="ts" generic="TData extends RowData">
// The package's DataTable on PrimeVue's DataTable: the same columns (TanStack column definitions) and data in, TanStack
// keeping the state (sorting, filters, pages, column visibility, row selection) and handing PrimeVue the rows of the
// page. Each visible column is a PrimeVue Column whose header and body slots draw ours' header and cells; our table's
// classes and data-slots on DataTable's container, table, head, rows and cells. The toolbar is DataTable's header,
// the summary and pages its footer; the loading rows are Skeletons, the empty slot its empty message.
import type { ColumnDef, RowData, RowSelectionState } from '@tanstack/vue-table'
import type { HTMLAttributes } from 'vue'
import { FlexRender, useTable } from '@tanstack/vue-table'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import { computed, h } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { AisCheckbox as Checkbox } from '../checkbox'
import { AisEmpty as Empty, AisEmptyHeader as EmptyHeader, AisEmptyTitle as EmptyTitle } from '../empty'
import { AisPagination as Pagination, AisPaginationContent as PaginationContent, AisPaginationEllipsis as PaginationEllipsis, AisPaginationItem as PaginationItem, AisPaginationNext as PaginationNext, AisPaginationPrevious as PaginationPrevious } from '../pagination'
import { AisSkeleton as Skeleton } from '../skeleton'
import { dataTableFeatures, type DataTableFeatures } from '.'
import DataTableColumnHeader from './AisDataTableColumnHeader.vue'

const props = withDefaults(defineProps<{
  columns: ColumnDef<DataTableFeatures, TData, any>[]
  data: TData[]
  loading?: boolean
  selectable?: boolean
  pageSize?: number
  getRowId?: (row: TData, index: number) => string
  labels?: { selectAll?: string, selectRow?: string, empty?: string, previous?: string, next?: string, selected?: string, page?: string }
  class?: HTMLAttributes['class']
}>(), {
  pageSize: 10,
})

const rowSelection = defineModel<RowSelectionState>('rowSelection', { default: () => ({}) })
const globalFilter = defineModel<string>('globalFilter', { default: '' })

const text = computed(() => ({ selectAll: 'Select all', selectRow: 'Select row', empty: 'No results', previous: 'Previous', next: 'Next', selected: '{selected} of {total} selected', page: 'Page {page} of {pages}', ...props.labels }))
const fill = (template: string, values: Record<string, number>) => template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))

const selectColumn: ColumnDef<DataTableFeatures, TData, unknown> = {
  id: 'select',
  header: ({ table }) => h(Checkbox, {
    'modelValue': table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate'),
    'onUpdate:modelValue': (value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value),
    'aria-label': text.value.selectAll,
  }),
  cell: ({ row }) => h(Checkbox, {
    'modelValue': row.getIsSelected(),
    'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
    'aria-label': text.value.selectRow,
  }),
  enableSorting: false,
  enableHiding: false,
}

const table = useTable({
  features: dataTableFeatures,
  get data() { return props.data },
  get columns() { return props.selectable ? [selectColumn, ...props.columns] : props.columns },
  get enableRowSelection() { return props.selectable },
  get getRowId() { return props.getRowId },
  globalFilterFn: 'includesString',
  initialState: { pagination: { pageIndex: 0, pageSize: props.pageSize } },
  state: {
    get rowSelection() { return rowSelection.value },
    get globalFilter() { return globalFilter.value },
  },
  onRowSelectionChange: (updater) => { rowSelection.value = typeof updater === 'function' ? updater(rowSelection.value) : updater },
  onGlobalFilterChange: (updater) => { globalFilter.value = typeof updater === 'function' ? updater(globalFilter.value) : updater },
})

const pagination = computed(() => table.atoms.pagination.get())
const visibleColumns = computed(() => table.getVisibleLeafColumns())
// PrimeVue's columns, by id: a string that changes only when the visible columns do, so a sort or a selection never
// rebuilds PrimeVue's columns (that would remount the cells and drop the focus of the button or checkbox pressed)
const columnKey = computed(() => visibleColumns.value.map((column) => column.id).join('\n'))
const columnIds = computed(() => columnKey.value.split('\n').filter(Boolean))
const col = (id: string) => table.getColumn(id)!
// The header row PrimeVue draws: one per column (TanStack's last header group)
const headers = computed(() => Object.fromEntries((table.getHeaderGroups().at(-1)?.headers ?? []).map((header) => [header.column.id, header])))
// PrimeVue's rows: TanStack's rows of the page, or as many placeholders as the page holds while loading
const rows = computed(() => (props.loading ? Array.from({ length: pagination.value.pageSize }, (_, i) => ({ id: `loading-${i}` })) : table.getRowModel().rows))
const cellOf = (row: any, columnId: string) => row.getVisibleCells().find((cell: any) => cell.column.id === columnId)

// Whole class names, so Tailwind finds them.
const SHOW_FROM = {
  'sm': 'hidden @sm:table-cell',
  'md': 'hidden @md:table-cell',
  'lg': 'hidden @lg:table-cell',
  'xl': 'hidden @xl:table-cell',
  '2xl': 'hidden @2xl:table-cell',
  '3xl': 'hidden @3xl:table-cell',
  '4xl': 'hidden @4xl:table-cell',
  '5xl': 'hidden @5xl:table-cell',
  '6xl': 'hidden @6xl:table-cell',
  '7xl': 'hidden @7xl:table-cell',
  '8xl': 'hidden @min-[96rem]:table-cell',
  '9xl': 'hidden @min-[120rem]:table-cell',
} as const
type Meta = { numeric?: boolean, primary?: boolean, showFrom?: keyof typeof SHOW_FROM }
const columnClass = (meta?: Meta) => cn(meta?.numeric && 'text-right tabular-nums', meta?.primary && 'w-full max-w-0', meta?.showFrom && SHOW_FROM[meta.showFrom])
const fullText = (value: unknown) => (typeof value === 'string' || typeof value === 'number' ? String(value) : undefined)
const ariaSort = (sorted: false | 'asc' | 'desc') => (sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined)

// Our table's classes, as ours' Table, TableHeader, TableBody, TableRow, TableHead and TableCell have them
const [containerClass, tableClass] = classes['table/Table']
const rowClass = classes['table/TableRow'][0]
const pt = computed(() => ({
  root: { 'data-slot': 'data-table', class: cn('@container flex w-full flex-col gap-4', props.class) },
  header: { class: 'contents' },
  tableContainer: { 'data-slot': 'table-container', class: containerClass },
  table: { 'data-slot': 'table', class: cn(tableClass) },
  thead: { 'data-slot': 'table-header', class: cn(classes['table/TableHeader'][0]) },
  headerRow: { 'data-slot': 'table-row', class: cn(rowClass) },
  tbody: { 'data-slot': 'table-body', class: cn(classes['table/TableBody'][0]) },
  bodyRow: ({ context }: { context: { index: number } }) => {
    const row = rows.value[context.index] as { getIsSelected?: () => boolean } | undefined
    // PrimeVue's rows take no focus of their own (tabindex) without its selection mode
    return { 'data-slot': 'table-row', 'data-state': row?.getIsSelected?.() ? 'selected' : undefined, 'tabindex': null, 'class': cn(rowClass) }
  },
  emptyMessage: { 'data-slot': 'table-row', class: cn(rowClass, 'hover:bg-transparent') },
  emptyMessageCell: { 'data-slot': 'table-cell', class: cn(classes['table/TableCell'][0], 'p-0') },
  footer: { class: 'flex items-center justify-between gap-4' },
}))
// Each column's head and cells: ours' TableHead and TableCell with the column's meta classes and sort state, read as
// PrimeVue draws the cell
const columnPt = (id: string) => ({
  headerCell: () => ({
    'data-slot': 'table-head',
    'class': cn(classes['table/TableHead'][0], columnClass(col(id).columnDef.meta)),
    'aria-sort': col(id).getCanSort() ? ariaSort(col(id).getIsSorted()) : undefined,
  }),
  columnHeaderContent: { class: 'contents' },
  bodyCell: () => ({ 'data-slot': 'table-cell', 'class': cn(classes['table/TableCell'][0], columnClass(col(id).columnDef.meta)) }),
})

defineExpose({ table })
</script>

<template>
  <DataTable :value="rows" data-key="id" unstyled :pt="pt">
    <template v-if="$slots.toolbar" #header>
      <slot name="toolbar" :table="table" />
    </template>
    <Column v-for="id in columnIds" :key="id" :column-key="id" :pt="columnPt(id)">
      <template #header>
        <template v-if="headers[id] && !headers[id].isPlaceholder">
          <DataTableColumnHeader v-if="typeof col(id).columnDef.header === 'string'" :column="col(id)" :title="col(id).columnDef.header as string" />
          <FlexRender v-else :header="headers[id]" />
        </template>
      </template>
      <template #body="{ data }">
        <Skeleton v-if="loading" :class="col(id).columnDef.meta?.numeric ? 'ml-auto h-4 w-12' : 'h-4 w-full max-w-40'" />
        <div v-else-if="col(id).columnDef.meta?.primary" class="truncate" :title="fullText(cellOf(data, id)?.getValue())">
          <slot :name="`cell-${id}`" v-bind="cellOf(data, id).getContext()">
            <FlexRender :cell="cellOf(data, id)" />
          </slot>
        </div>
        <slot v-else :name="`cell-${id}`" v-bind="cellOf(data, id).getContext()">
          <FlexRender :cell="cellOf(data, id)" />
        </slot>
      </template>
    </Column>
    <template #empty>
      <slot name="empty">
        <Empty class="p-10">
          <EmptyHeader>
            <EmptyTitle>{{ text.empty }}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      </slot>
    </template>
    <template v-if="!loading && (selectable || table.getPageCount() > 1)" #footer>
      <span class="text-ais-muted-foreground">
        <slot name="summary" :table="table">
          <template v-if="selectable">{{ fill(text.selected, { selected: table.getFilteredSelectedRowModel().rows.length, total: table.getFilteredRowModel().rows.length }) }}</template>
          <template v-else>{{ fill(text.page, { page: pagination.pageIndex + 1, pages: table.getPageCount() }) }}</template>
        </slot>
      </span>
      <Pagination
        v-if="table.getPageCount() > 1"
        v-slot="{ page }"
        :page="pagination.pageIndex + 1"
        :total="table.getFilteredRowModel().rows.length"
        :items-per-page="pagination.pageSize"
        :sibling-count="1"
        class="mx-0 w-auto"
        @update:page="(page: number) => table.setPageIndex(page - 1)"
      >
        <PaginationContent v-slot="{ items }">
          <PaginationPrevious :label="text.previous" />
          <template v-for="(item, i) in items" :key="i">
            <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">{{ item.value }}</PaginationItem>
            <PaginationEllipsis v-else :index="i" />
          </template>
          <PaginationNext :label="text.next" />
        </PaginationContent>
      </Pagination>
    </template>
  </DataTable>
</template>
