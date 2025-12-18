<script setup lang="ts">
import { h, computed, ref } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { ArrowUpDown, Filter } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTable } from '@/components/ui/data-table'
import PageHeader from '@/components/layout/PageHeader.vue'
import { Plus, MoreHorizontal } from 'lucide-vue-next'

interface User {
  id: number
  name: string
  email: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Active' | 'Pending' | 'Inactive'
  avatar: string
  lastActive: string
}

const users: User[] = [
  { id: 1, name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Admin', status: 'Active', avatar: 'SC', lastActive: '2 min ago' },
  { id: 2, name: 'Mike Johnson', email: 'mike.j@example.com', role: 'Editor', status: 'Active', avatar: 'MJ', lastActive: '15 min ago' },
  { id: 3, name: 'Emily Davis', email: 'emily.d@example.com', role: 'Viewer', status: 'Pending', avatar: 'ED', lastActive: '1 hour ago' },
  { id: 4, name: 'Alex Turner', email: 'alex.t@example.com', role: 'Editor', status: 'Active', avatar: 'AT', lastActive: '3 hours ago' },
  { id: 5, name: 'Lisa Wang', email: 'lisa.w@example.com', role: 'Viewer', status: 'Inactive', avatar: 'LW', lastActive: '2 days ago' },
  { id: 6, name: 'John Smith', email: 'john.s@example.com', role: 'Admin', status: 'Active', avatar: 'JS', lastActive: '5 min ago' },
  { id: 7, name: 'Anna Brown', email: 'anna.b@example.com', role: 'Editor', status: 'Active', avatar: 'AB', lastActive: '30 min ago' },
  { id: 8, name: 'David Lee', email: 'david.l@example.com', role: 'Viewer', status: 'Pending', avatar: 'DL', lastActive: '2 hours ago' },
  { id: 9, name: 'Rachel Green', email: 'rachel.g@example.com', role: 'Editor', status: 'Active', avatar: 'RG', lastActive: '10 min ago' },
  { id: 10, name: 'Tom Wilson', email: 'tom.w@example.com', role: 'Viewer', status: 'Active', avatar: 'TW', lastActive: '1 hour ago' },
  { id: 11, name: 'Emma White', email: 'emma.w@example.com', role: 'Admin', status: 'Active', avatar: 'EW', lastActive: '20 min ago' },
  { id: 12, name: 'James Black', email: 'james.b@example.com', role: 'Editor', status: 'Inactive', avatar: 'JB', lastActive: '1 week ago' },
]

const activeTab = ref('all')
const totalCount = computed(() => users.length)

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'text-emerald-500'
    case 'Pending': return 'text-amber-500'
    default: return 'text-muted-foreground'
  }
}

const getRoleColor = (role: string) => {
  switch (role) {
    case 'Admin': return 'text-primary font-medium'
    case 'Editor': return 'text-foreground'
    default: return 'text-muted-foreground'
  }
}

// Column definitions
const columns: ColumnDef<User>[] = [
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
    accessorKey: 'name',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Name', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h('div', {
          class: 'w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium flex-shrink-0',
        }, row.original.avatar),
        h('span', { class: 'font-medium' }, row.getValue('name')),
      ]),
  },
  {
    accessorKey: 'email',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Email', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('email')),
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({ row }) => h('span', { class: getRoleColor(row.getValue('role')) }, row.getValue('role')),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      return h('div', { class: 'flex items-center gap-2' }, [
        h('span', { class: `w-1.5 h-1.5 rounded-full ${status === 'Active' ? 'bg-emerald-500' : status === 'Pending' ? 'bg-amber-500' : 'bg-muted-foreground'}` }),
        h('span', { class: getStatusColor(status) }, status),
      ])
    },
  },
  {
    accessorKey: 'lastActive',
    header: 'Last Active',
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('lastActive')),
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
    <PageHeader title="Users">
      <template #actions>
        <Button size="sm" class="gap-2">
          <Plus class="w-4 h-4" />
          Add User
        </Button>
      </template>
      <template #tabs>
        <button
          :class="[
            'pb-3 text-sm font-medium border-b-2 -mb-px transition-colors',
            activeTab === 'all' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
          ]"
          @click="activeTab = 'all'"
        >
          All Users
        </button>
        <button
          :class="[
            'pb-3 text-sm font-medium border-b-2 -mb-px transition-colors',
            activeTab === 'active' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
          ]"
          @click="activeTab = 'active'"
        >
          Active
        </button>
        <button
          :class="[
            'pb-3 text-sm font-medium border-b-2 -mb-px transition-colors',
            activeTab === 'pending' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
          ]"
          @click="activeTab = 'pending'"
        >
          Pending
        </button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 overflow-y-auto">
      <DataTable
        :columns="columns"
        :data="users"
        search-key="email"
        search-placeholder="Search by email..."
      >
        <template #filters>
          <Button variant="outline" size="sm" class="gap-2">
            <Filter class="h-3 w-3" />
            Role
          </Button>
          <Button variant="outline" size="sm" class="gap-2">
            <Filter class="h-3 w-3" />
            Status
          </Button>
        </template>
        <template #actions>
          <span class="text-sm text-muted-foreground">{{ totalCount }} Users</span>
        </template>
      </DataTable>
    </div>
  </div>
</template>
