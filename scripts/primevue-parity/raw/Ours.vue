<!-- The review's page of PR 68 with our components: the same controls, states and blocks as raw/Prime.vue writes them in plain PrimeVue with AisPreset. check-primevue-parity.mjs pairs them by data-m. -->
<script setup>
import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import { BellIcon, CopyIcon, EllipsisIcon, PencilIcon, PlusIcon, Trash2Icon, InfoIcon, CircleCheckIcon, TriangleAlertIcon, CircleXIcon, ScanSearchIcon, MoonIcon } from '@lucide/vue'
import { Button } from '@aisgroup/design/ui/button'
import { Input } from '@aisgroup/design/ui/input'
import { Textarea } from '@aisgroup/design/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@aisgroup/design/ui/select'
import { MultiSelect } from '@aisgroup/design/ui/multi-select'
import { Checkbox } from '@aisgroup/design/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@aisgroup/design/ui/radio-group'
import { Switch } from '@aisgroup/design/ui/switch'
import { DatePicker } from '@aisgroup/design/ui/date-picker'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@aisgroup/design/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@aisgroup/design/ui/card'
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@aisgroup/design/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@aisgroup/design/ui/sheet'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@aisgroup/design/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@aisgroup/design/ui/tooltip'
import { Toaster } from '@aisgroup/design/ui/sonner'
import { Badge } from '@aisgroup/design/ui/badge'
import { StatusLabel } from '@aisgroup/design/ui/status-label'
import { Alert, AlertDescription, AlertTitle } from '@aisgroup/design/ui/alert'
import { DataTable } from '@aisgroup/design/ui/data-table'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@aisgroup/design/ui/pagination'
import { Skeleton } from '@aisgroup/design/ui/skeleton'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@aisgroup/design/ui/breadcrumb'
import { Avatar, AvatarFallback } from '@aisgroup/design/ui/avatar'
import { Progress } from '@aisgroup/design/ui/progress'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@aisgroup/design/ui/empty'
import TopBar from '@aisgroup/design/blocks/TopBar.vue'
import PageLayout from '@aisgroup/design/blocks/PageLayout.vue'
import FigureCards from '@aisgroup/design/blocks/FigureCards.vue'
import LoginPage from '@aisgroup/design/blocks/LoginPage.vue'

const q = new URLSearchParams(location.search)
const view = q.get('view') || 'kit'
const open = q.get('open') || ''
const dialog = ref(open === 'dialog')
const sheet = ref(open === 'sheet')
const text = ref('PCB inspection'); const notes = ref('Top-side AOI after reflow')
const size = ref('small')
const datasets = ['PCB inspection', 'Tortilla line', 'Blister packaging', 'Cable harness'].map((d) => ({ value: d, label: d }))
const chosen = ref(['PCB inspection', 'Cable harness'])
const checked = ref(true); const radio = ref('a'); const sw = ref(true); const date = ref()
const page = ref(1)
const rows = Array.from({ length: 12 }, (_, i) => ({ name: `m-inspection-${String(i + 1).padStart(2, '0')}`, images: 1000 + i * 137, accuracy: 90 + (i % 9) }))
const columns = [
  { accessorKey: 'name', header: 'Name', meta: { primary: true } },
  { accessorKey: 'images', header: 'Images', meta: { numeric: true } },
  { accessorKey: 'accuracy', header: 'Accuracy', meta: { numeric: true } },
]
const figures = [
  { id: 'a', label: 'Images', value: '12,480' }, { id: 'b', label: 'Models', value: 14 },
  { id: 'c', label: 'Accuracy', value: '97.4%' }, { id: 'd', label: 'Pending', value: 3, detail: '2 over a week' },
]
onMounted(() => { if (open === 'toast') toast.success('Dataset saved', { description: 'PCB inspection' }) })
</script>

<template>
  <TooltipProvider>
  <div v-if="view === 'login'" class="h-screen"><LoginPage data-m="login" panel-title="AI Visual Inspection Platform" panel-subtitle="Login to access your management panel" title="Welcome" subtitle="Sign in with your email and password" /></div>
  <div v-else class="min-h-screen bg-background text-foreground">
    <TopBar full data-m="topbar">
      <span class="font-medium">Rosepetal</span>
      <template #actions>
        <Button variant="topbar" size="icon-round" aria-label="Dark mode" data-m="topbar-btn"><MoonIcon /></Button>
      </template>
    </TopBar>
    <div class="mx-auto flex max-w-5xl flex-col gap-8 p-6">
      <PageLayout title="Datasets" description="All datasets of the plant" data-m="pageheader">
        <template #actions><Button data-m="pageheader-action"><PlusIcon data-icon="inline-start" />New dataset</Button></template>
      </PageLayout>

      <section class="flex flex-wrap items-center gap-3" data-g="buttons">
        <Button data-m="btn-default">Save</Button>
        <Button variant="secondary" data-m="btn-secondary">Cancel</Button>
        <Button variant="outline" data-m="btn-outline">Export</Button>
        <Button variant="ghost" data-m="btn-ghost">Details</Button>
        <Button variant="destructive" data-m="btn-destructive">Delete</Button>
        <Button variant="link" data-m="btn-link">Open guide</Button>
        <Button size="sm" data-m="btn-sm">Small</Button>
        <Button size="lg" data-m="btn-lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Notifications" data-m="btn-icon"><BellIcon /></Button>
        <Button disabled data-m="btn-disabled">Disabled</Button>
        <Button disabled data-m="btn-loading"><span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />Saving</Button>
      </section>

      <section class="grid gap-4 sm:grid-cols-2" data-g="fields">
        <Input v-model="text" data-m="input" />
        <Select v-model="size">
          <SelectTrigger class="w-full" aria-label="Model size" data-m="select"><SelectValue /></SelectTrigger>
          <SelectContent data-m="select-panel">
            <SelectItem value="nano">Nano</SelectItem><SelectItem value="small" data-m="select-option">Small</SelectItem>
            <SelectItem value="medium">Medium</SelectItem><SelectItem value="large">Large</SelectItem>
          </SelectContent>
        </Select>
        <Textarea v-model="notes" data-m="textarea" />
        <MultiSelect v-model="chosen" :options="datasets" placeholder="Select datasets" data-m="multiselect" />
        <div class="flex items-center gap-6">
          <Checkbox v-model="checked" data-m="checkbox" aria-label="Labelled" />
          <RadioGroup v-model="radio" class="flex gap-3"><RadioGroupItem value="a" data-m="radio" aria-label="A" /><RadioGroupItem value="b" aria-label="B" /></RadioGroup>
          <Switch v-model="sw" data-m="switch" aria-label="Active" />
        </div>
        <DatePicker v-model="date" data-m="datepicker" />
      </section>

      <section class="flex flex-col gap-4" data-g="tabs">
        <Tabs default-value="a">
          <TabsList variant="line" data-m="tabs-list"><TabsTrigger value="a" data-m="tab-active">Images</TabsTrigger><TabsTrigger value="b" data-m="tab">Models</TabsTrigger></TabsList>
          <TabsContent value="a">Images panel</TabsContent>
        </Tabs>
        <Tabs default-value="a">
          <TabsList data-m="tabs-default-list"><TabsTrigger value="a">Images</TabsTrigger><TabsTrigger value="b">Models</TabsTrigger></TabsList>
        </Tabs>
        <Card data-m="card" class="max-w-sm">
          <CardHeader><CardTitle data-m="card-title">Storage</CardTitle><CardDescription>46 of 50 GB used</CardDescription></CardHeader>
          <CardContent>Card body text.</CardContent>
        </Card>
      </section>

      <section class="flex flex-wrap items-center gap-4" data-g="badges">
        <Badge data-m="badge-default">12</Badge>
        <Badge variant="secondary" data-m="badge-secondary">Archived</Badge>
        <Badge variant="outline" data-m="badge-outline">Object detection</Badge>
        <StatusLabel tone="success" data-m="status-success">Finished</StatusLabel>
        <StatusLabel tone="warning" data-m="status-warning">Paused</StatusLabel>
        <StatusLabel tone="destructive" data-m="status-destructive">Failed</StatusLabel>
        <StatusLabel tone="running" data-m="status-running">Training</StatusLabel>
      </section>

      <section class="grid gap-3" data-g="alerts">
        <Alert variant="info" data-m="alert-info"><InfoIcon /><AlertTitle>Validate before training</AlertTitle><AlertDescription>12 images have no tag yet.</AlertDescription></Alert>
        <Alert variant="success" data-m="alert-success"><CircleCheckIcon /><AlertTitle>Model trained</AlertTitle><AlertDescription>Finished in 41 minutes.</AlertDescription></Alert>
        <Alert variant="warning" data-m="alert-warning"><TriangleAlertIcon /><AlertTitle>Storage almost full</AlertTitle><AlertDescription>46 of 50 GB used.</AlertDescription></Alert>
        <Alert variant="destructive" data-m="alert-error"><CircleXIcon /><AlertTitle>The usage could not load</AlertTitle><AlertDescription>The service did not answer.</AlertDescription></Alert>
      </section>

      <section data-g="table">
        <DataTable :columns="columns" :data="rows" :page-size="5" data-m="datatable" />
      </section>
      <section data-g="paginator">
        <Pagination v-slot="{ page: current }" v-model:page="page" :total="100" :items-per-page="10" :sibling-count="1" class="mx-0 w-auto" data-m="paginator">
          <PaginationContent v-slot="{ items }">
            <PaginationPrevious />
            <template v-for="(item, i) in items" :key="i">
              <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === current" :data-m="item.value === current ? 'page-active' : (item.value === 2 ? 'page' : undefined)">{{ item.value }}</PaginationItem>
              <PaginationEllipsis v-else :index="i" />
            </template>
            <PaginationNext />
          </PaginationContent>
        </Pagination>
      </section>

      <section class="flex flex-wrap items-center gap-6" data-g="misc">
        <Skeleton class="h-4 w-40" data-m="skeleton" />
        <Breadcrumb data-m="breadcrumb"><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#" data-m="crumb-link">Datasets</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator data-m="crumb-sep" /><BreadcrumbItem><BreadcrumbPage data-m="crumb-page">PCB inspection</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
        <Avatar data-m="avatar"><AvatarFallback>LM</AvatarFallback></Avatar>
        <Progress :model-value="60" class="w-40" data-m="progress" />
      </section>

      <section class="flex flex-wrap items-center gap-3" data-g="overlays">
        <Button variant="outline" data-m="open-dialog" @click="dialog = true">Edit dataset</Button>
        <Button variant="outline" data-m="open-sheet" @click="sheet = true">Filters</Button>
        <DropdownMenu>
          <DropdownMenuTrigger as-child><Button variant="ghost" size="icon-sm" aria-label="Actions" data-m="open-menu"><EllipsisIcon /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end" data-m="menu-panel">
            <DropdownMenuItem data-m="menu-item"><PencilIcon />Rename</DropdownMenuItem>
            <DropdownMenuItem><CopyIcon />Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive"><Trash2Icon />Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tooltip><TooltipTrigger as-child><Button variant="ghost" size="icon" aria-label="Zoom in" data-m="open-tooltip"><ScanSearchIcon /></Button></TooltipTrigger><TooltipContent data-m="tooltip">Zoom in</TooltipContent></Tooltip>
        <Button variant="outline" data-m="open-toast" @click="toast.success('Dataset saved', { description: 'PCB inspection' })">Toast</Button>
      </section>

      <section class="grid gap-6" data-g="blocks">
        <div class="bg-page p-4"><FigureCards :figures="figures" data-m="figures" /></div>
        <Empty class="w-full" data-m="empty">
          <EmptyHeader><EmptyMedia variant="icon"><ScanSearchIcon /></EmptyMedia><EmptyTitle data-m="empty-title">No images match the filters</EmptyTitle><EmptyDescription data-m="empty-desc">Try another tag or clear the filters.</EmptyDescription></EmptyHeader>
          <EmptyContent><Button variant="outline">Clear filters</Button></EmptyContent>
        </Empty>
      </section>
    </div>

    <Dialog v-model:open="dialog">
      <DialogContent class="sm:max-w-md" data-m="dialog" @open-auto-focus="(e) => e.preventDefault()">
        <DialogHeader data-m="dialog-header"><DialogTitle data-m="dialog-title">Edit dataset</DialogTitle><DialogDescription class="sr-only">Change the name.</DialogDescription></DialogHeader>
        <DialogBody><Input model-value="PCB inspection" /></DialogBody>
        <DialogFooter data-m="dialog-footer">
          <Button variant="secondary" size="modal" data-m="dialog-cancel" @click="dialog = false">Cancel</Button>
          <Button size="modal" data-m="dialog-save" @click="dialog = false">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    <Sheet v-model:open="sheet">
      <SheetContent data-m="sheet" @open-auto-focus="(e) => e.preventDefault()">
        <SheetHeader><SheetTitle data-m="sheet-title">Filters</SheetTitle><SheetDescription class="sr-only">Filters</SheetDescription></SheetHeader>
        <div class="flex-1 px-4">Content</div>
        <SheetFooter class="flex-row *:flex-1"><Button variant="secondary" size="modal" @click="sheet = false">Cancel</Button><Button size="modal">Apply</Button></SheetFooter>
      </SheetContent>
    </Sheet>
    <Toaster />
  </div>
  </TooltipProvider>
</template>
