<script setup lang="ts">
import { h, computed } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { ArrowUpDown, Filter } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTable } from '@/components/ui/data-table'
import PageHeader from '@/components/layout/PageHeader.vue'
import { Plus, FileText, Image, Video, File, MoreHorizontal } from 'lucide-vue-next'

interface Page {
  id: number
  title: string
  type: string
  status: 'Published' | 'Draft' | 'Under Review'
  views: number
  updated: string
}

const pages: Page[] = [
  { id: 1, title: 'Getting Started Guide', type: 'Document', status: 'Published', views: 1234, updated: '2 hours ago' },
  { id: 2, title: 'Product Showcase', type: 'Media', status: 'Draft', views: 0, updated: '1 day ago' },
  { id: 3, title: 'Video Tutorial Series', type: 'Video', status: 'Published', views: 8921, updated: '3 days ago' },
  { id: 4, title: 'API Documentation', type: 'Document', status: 'Published', views: 5678, updated: '1 week ago' },
  { id: 5, title: 'Company Profile', type: 'Document', status: 'Under Review', views: 234, updated: '2 weeks ago' },
  { id: 6, title: 'Feature Announcement', type: 'Document', status: 'Published', views: 3456, updated: '3 days ago' },
  { id: 7, title: 'User Guide v2', type: 'Document', status: 'Draft', views: 0, updated: '5 days ago' },
  { id: 8, title: 'Marketing Assets', type: 'Media', status: 'Published', views: 789, updated: '1 week ago' },
]

const totalCount = computed(() => pages.length)

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'document': return FileText
    case 'media': return Image
    case 'video': return Video
    default: return File
  }
}

// Column definitions
const columns: ColumnDef<Page>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(Checkbox, {
        'modelValue': table.getIsAllPageRowsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value),
        'ariaLabel': 'Select all',
      }),
    cell: ({ row }) =>
      h(Checkbox, {
        'modelValue': row.getIsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
        'ariaLabel': 'Select row',
      }),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'title',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Title', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h('div', { class: 'w-7 h-7 rounded bg-muted flex items-center justify-center flex-shrink-0' }, [
          h(getTypeIcon(row.original.type), { class: 'w-3.5 h-3.5 text-muted-foreground' }),
        ]),
        h('span', { class: 'font-medium' }, row.getValue('title')),
      ]),
  },
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('type')),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      if (status === 'Published') {
        return h('span', { class: 'text-emerald-500 font-medium' }, status)
      } else if (status === 'Draft') {
        return h('span', { class: 'text-muted-foreground' }, status)
      } else {
        return h('span', { class: 'text-amber-500' }, status)
      }
    },
  },
  {
    accessorKey: 'views',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Views', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, (row.getValue('views') as number).toLocaleString()),
  },
  {
    accessorKey: 'updated',
    header: 'Updated',
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('updated')),
  },
  {
    id: 'actions',
    cell: () =>
      h(Button, { variant: 'ghost', size: 'icon-sm' }, () =>
        h(MoreHorizontal, { class: 'h-4 w-4' }),
      ),
  },
]
</script>

<template>
  <div class="flex flex-col h-full">
    <PageHeader title="Pages">
      <template #actions>
        <Button size="sm" class="gap-2">
          <Plus class="w-4 h-4" />
          Create Page
        </Button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 overflow-y-auto">
      <DataTable
        :columns="columns"
        :data="pages"
        search-key="title"
        search-placeholder="Filter pages..."
      >
        <template #filters>
          <Button variant="outline" size="sm" class="gap-2">
            <Filter class="h-3 w-3" />
            Type
          </Button>
          <Button variant="outline" size="sm" class="gap-2">
            <Filter class="h-3 w-3" />
            Status
          </Button>
        </template>
        <template #actions>
          <span class="text-sm text-muted-foreground">{{ totalCount }} Pages</span>
        </template>
      </DataTable>
    </div>
  </div>
</template>
