<!-- The review's page of PR 68 in plain PrimeVue with AisPreset (and the kit's blocks): the same controls, states and blocks as raw/Ours.vue. check-primevue-parity.mjs pairs them by data-m. -->
<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import MultiSelect from 'primevue/multiselect'
import Checkbox from 'primevue/checkbox'
import RadioButton from 'primevue/radiobutton'
import ToggleSwitch from 'primevue/toggleswitch'
import DatePicker from 'primevue/datepicker'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Card from 'primevue/card'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import Menu from 'primevue/menu'
import Toast from 'primevue/toast'
import Tag from 'primevue/tag'
import Message from 'primevue/message'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Paginator from 'primevue/paginator'
import Skeleton from 'primevue/skeleton'
import Breadcrumb from 'primevue/breadcrumb'
import Avatar from 'primevue/avatar'
import ProgressBar from 'primevue/progressbar'
import Password from 'primevue/password'
import InputNumber from 'primevue/inputnumber'
import Tree from 'primevue/tree'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import Panel from 'primevue/panel'
import Menubar from 'primevue/menubar'
import TieredMenu from 'primevue/tieredmenu'
import { AisTopBar, AisPageHeader, AisEmpty, AisFigureCards, AisStatusLabel, AisLoginPage } from '@aisgroup/design/primevue'

const q = new URLSearchParams(location.search)
const view = q.get('view') || 'kit'
const open = q.get('open') || ''
const toast = useToast()
const dialog = ref(open === 'dialog')
const sheet = ref(open === 'sheet')
const text = ref('PCB inspection'); const notes = ref('Top-side AOI after reflow')
const sizes = ['Nano', 'Small', 'Medium', 'Large']; const size = ref('Small')
const datasets = ['PCB inspection', 'Tortilla line', 'Blister packaging', 'Cable harness']
const chosen = ref(['PCB inspection', 'Cable harness'])
const checked = ref(true); const radio = ref('a'); const sw = ref(true); const date = ref()
const rows = Array.from({ length: 12 }, (_, i) => ({ name: `m-inspection-${String(i + 1).padStart(2, '0')}`, images: 1000 + i * 137, accuracy: 90 + (i % 9) }))
const figures = [
  { id: 'a', label: 'Images', value: '12,480' }, { id: 'b', label: 'Models', value: 14 },
  { id: 'c', label: 'Accuracy', value: '97.4%' }, { id: 'd', label: 'Pending', value: 3, detail: '2 over a week' },
]
const menu = ref()
const menuItems = [
  { label: 'Rename', icon: 'li li-pencil' }, { label: 'Duplicate', icon: 'li li-copy' }, { separator: true },
  { label: 'Delete', icon: 'li li-trash-2', class: 'p-menuitem-danger' },
]
// PrimeVue components that draw internal icons: every one must be a Lucide mask (check-primevue-parity.mjs)
const nodes = [{ key: 'pcb', label: 'PCB inspection', children: [{ key: 'ok', label: 'Normal' }, { key: 'nok', label: 'Anomaly', children: [{ key: 'b1', label: 'board-0398.png' }] }] }]
const nested = [{ label: 'Dataset', items: [{ label: 'Export', items: [{ label: 'CSV' }] }, { label: 'Archive' }] }, { label: 'Help' }]
const expandedRows = ref({})
const crumbs = [{ label: 'Datasets', url: '#' }, { label: 'PCB inspection' }]
const showToast = () => toast.add({ severity: 'success', summary: 'Dataset saved', detail: 'PCB inspection', life: 600000 })
onMounted(() => { if (open === 'toast') showToast() })
</script>

<template>
  <div v-if="view === 'login'" class="h-screen"><AisLoginPage data-m="login" panel-title="AI Visual Inspection Platform" panel-subtitle="Login to access your management panel" title="Welcome" subtitle="Sign in with your email and password" /></div>
  <div v-else class="min-h-screen bg-ais-background text-ais-foreground">
    <AisTopBar full data-m="topbar">
      <span class="font-medium">Rosepetal</span>
      <template #actions><Button text rounded icon="li li-moon" aria-label="Dark mode" data-m="topbar-btn" /></template>
    </AisTopBar>
    <div class="mx-auto flex max-w-5xl flex-col gap-8 p-6">
      <AisPageHeader title="Datasets" description="All datasets of the plant" data-m="pageheader">
        <template #actions><Button label="New dataset" icon="li li-plus" data-m="pageheader-action" /></template>
      </AisPageHeader>

      <section class="flex flex-wrap items-center gap-3" data-g="buttons">
        <Button label="Save" data-m="btn-default" />
        <Button label="Cancel" severity="secondary" data-m="btn-secondary" />
        <Button label="Export" outlined data-m="btn-outline" />
        <Button label="Details" text data-m="btn-ghost" />
        <Button label="Delete" severity="danger" data-m="btn-destructive" />
        <Button label="Open guide" link data-m="btn-link" />
        <Button label="Small" size="small" data-m="btn-sm" />
        <Button label="Large" size="large" data-m="btn-lg" />
        <Button icon="li li-bell" outlined aria-label="Notifications" data-m="btn-icon" />
        <Button label="Disabled" disabled data-m="btn-disabled" />
        <Button label="Saving" loading data-m="btn-loading" />
      </section>

      <section class="grid gap-4 sm:grid-cols-2" data-g="fields">
        <InputText v-model="text" data-m="input" />
        <Select v-model="size" :options="sizes" aria-label="Model size" data-m="select" :pt="{ overlay: { 'data-m': 'select-panel' } }" />
        <Textarea v-model="notes" data-m="textarea" />
        <MultiSelect v-model="chosen" :options="datasets" display="chip" placeholder="Select datasets" data-m="multiselect" />
        <div class="flex items-center gap-6">
          <Checkbox v-model="checked" binary data-m="checkbox" aria-label="Labelled" />
          <div class="flex gap-3"><RadioButton v-model="radio" value="a" data-m="radio" aria-label="A" /><RadioButton v-model="radio" value="b" aria-label="B" /></div>
          <ToggleSwitch v-model="sw" data-m="switch" aria-label="Active" />
        </div>
        <DatePicker v-model="date" show-icon data-m="datepicker" />
      </section>

      <section class="flex flex-col gap-4" data-g="tabs">
        <Tabs value="a">
          <TabList data-m="tabs-list"><Tab value="a" data-m="tab-active">Images</Tab><Tab value="b" data-m="tab">Models</Tab></TabList>
          <TabPanels><TabPanel value="a">Images panel</TabPanel></TabPanels>
        </Tabs>
        <Card data-m="card" class="max-w-sm">
          <template #title><span data-m="card-title">Storage</span></template>
          <template #subtitle>46 of 50 GB used</template>
          <template #content>Card body text.</template>
        </Card>
      </section>

      <section class="flex flex-wrap items-center gap-4" data-g="badges">
        <Tag value="12" data-m="badge-default" />
        <Tag value="Archived" severity="secondary" data-m="badge-secondary" />
        <Tag value="Object detection" severity="contrast" data-m="badge-outline" />
        <Tag value="Finished" severity="success" data-m="status-success" />
        <Tag value="Paused" severity="warn" data-m="status-warning" />
        <AisStatusLabel tone="destructive" data-m="status-destructive">Failed</AisStatusLabel>
        <AisStatusLabel tone="running" data-m="status-running">Training</AisStatusLabel>
      </section>

      <section class="grid gap-3" data-g="alerts">
        <Message severity="info" icon="li li-info" data-m="alert-info"><b>Validate before training</b> 12 images have no tag yet.</Message>
        <Message severity="success" icon="li li-circle-check" data-m="alert-success"><b>Model trained</b> Finished in 41 minutes.</Message>
        <Message severity="warn" icon="li li-triangle-alert" data-m="alert-warning"><b>Storage almost full</b> 46 of 50 GB used.</Message>
        <Message severity="error" icon="li li-circle-x" data-m="alert-error"><b>The usage could not load</b> The service did not answer.</Message>
      </section>

      <section data-g="table">
        <DataTable :value="rows" paginator :rows="5" data-m="datatable">
          <Column field="name" header="Name" sortable />
          <Column field="images" header="Images" sortable />
          <Column field="accuracy" header="Accuracy" sortable />
        </DataTable>
      </section>
      <section data-g="paginator">
        <Paginator :rows="10" :total-records="100" data-m="paginator" />
      </section>

      <section class="flex flex-wrap items-center gap-6" data-g="misc">
        <Skeleton width="10rem" height="1rem" data-m="skeleton" />
        <Breadcrumb :model="crumbs" data-m="breadcrumb" />
        <Avatar label="LM" shape="circle" data-m="avatar" />
        <ProgressBar :value="60" class="w-40" data-m="progress" />
      </section>

      <section class="flex flex-wrap items-center gap-3" data-g="overlays">
        <Button label="Edit dataset" outlined data-m="open-dialog" @click="dialog = true" />
        <Button label="Filters" outlined data-m="open-sheet" @click="sheet = true" />
        <Button icon="li li-ellipsis" text size="small" aria-label="Actions" data-m="open-menu" @click="(e) => menu.toggle(e)" />
        <Menu ref="menu" :model="menuItems" popup data-m="menu-panel" />
        <Button v-tooltip.top="'Zoom in'" icon="li li-scan-search" text aria-label="Zoom in" data-m="open-tooltip" />
        <Button label="Toast" outlined data-m="open-toast" @click="showToast" />
      </section>

      <section class="grid gap-6" data-g="blocks">
        <div class="bg-ais-page p-4"><AisFigureCards :figures="figures" data-m="figures" /></div>
        <AisEmpty title="No images match the filters" description="Try another tag or clear the filters." icon="li li-scan-search" data-m="empty">
          <Button label="Clear filters" outlined />
        </AisEmpty>
      </section>
      <section class="grid gap-4 sm:grid-cols-2" data-g="internal-icons">
        <Password model-value="secret" toggle-mask :feedback="false" />
        <div class="flex gap-3"><InputNumber :model-value="16" show-buttons /><InputNumber :model-value="4" show-buttons button-layout="horizontal" /></div>
        <Tree :value="nodes" :expanded-keys="{ pcb: true }" />
        <Accordion value="0"><AccordionPanel value="0"><AccordionHeader>Open</AccordionHeader><AccordionContent>Body</AccordionContent></AccordionPanel><AccordionPanel value="1"><AccordionHeader>Closed</AccordionHeader><AccordionContent>Body</AccordionContent></AccordionPanel></Accordion>
        <Panel header="Details" toggleable>Body</Panel>
        <Panel header="Collapsed" toggleable collapsed>Body</Panel>
        <Menubar :model="nested" />
        <TieredMenu :model="nested" />
        <DataTable v-model:expanded-rows="expandedRows" :value="rows.slice(0, 2)" data-key="name" class="sm:col-span-2">
          <Column expander style="width: 3rem" />
          <Column field="name" header="Name" />
        </DataTable>
      </section>
    </div>

    <Dialog v-model:visible="dialog" modal header="Edit dataset" class="w-full max-w-md" data-m="dialog">
      <InputText model-value="PCB inspection" class="w-full" />
      <template #footer>
        <Button label="Cancel" text data-m="dialog-cancel" @click="dialog = false" />
        <Button label="Save" data-m="dialog-save" @click="dialog = false" />
      </template>
    </Dialog>
    <Drawer v-model:visible="sheet" header="Filters" position="right" data-m="sheet">
      Content
      <template #footer><div class="flex gap-3"><Button label="Cancel" text class="flex-1" /><Button label="Apply" class="flex-1" /></div></template>
    </Drawer>
    <Toast />
  </div>
</template>
