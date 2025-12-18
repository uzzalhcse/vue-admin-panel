<script setup lang="ts">
import { h, computed } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { ArrowUpDown } from 'lucide-vue-next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/ui/data-table'
import PageHeader from '@/components/layout/PageHeader.vue'
import { TrendingUp, Users, Eye, Clock, ArrowUpRight, Globe, MousePointer } from 'lucide-vue-next'

const metrics = [
  { title: 'Page Views', value: '128,430', change: '+14.2%', icon: Eye },
  { title: 'Unique Visitors', value: '24,560', change: '+8.1%', icon: Users },
  { title: 'Avg. Session', value: '4m 32s', change: '+2.3%', icon: Clock },
  { title: 'Bounce Rate', value: '42.3%', change: '-5.2%', icon: MousePointer },
]

interface PageAnalytics {
  path: string
  views: number
  uniqueVisitors: number
  avgTime: string
  bounceRate: string
}

const topPages: PageAnalytics[] = [
  { path: '/dashboard', views: 12543, uniqueVisitors: 8234, avgTime: '5m 12s', bounceRate: '32.1%' },
  { path: '/products', views: 8921, uniqueVisitors: 5678, avgTime: '4m 45s', bounceRate: '28.5%' },
  { path: '/users', views: 6234, uniqueVisitors: 4123, avgTime: '3m 30s', bounceRate: '45.2%' },
  { path: '/settings', views: 4521, uniqueVisitors: 3456, avgTime: '2m 15s', bounceRate: '52.3%' },
  { path: '/analytics', views: 3890, uniqueVisitors: 2987, avgTime: '6m 20s', bounceRate: '25.8%' },
  { path: '/reports', views: 2345, uniqueVisitors: 1876, avgTime: '4m 10s', bounceRate: '38.9%' },
]

const topCountries = [
  { name: 'United States', flag: '🇺🇸', visitors: 45231, percentage: 35 },
  { name: 'United Kingdom', flag: '🇬🇧', visitors: 23456, percentage: 18 },
  { name: 'Germany', flag: '🇩🇪', visitors: 18234, percentage: 14 },
  { name: 'France', flag: '🇫🇷', visitors: 12456, percentage: 10 },
]

const trafficData = [45, 62, 38, 75, 52, 88, 65, 92, 48, 78, 55, 85]
const totalPages = computed(() => topPages.length)

const columns: ColumnDef<PageAnalytics>[] = [
  {
    accessorKey: 'path',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Page', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) => h('code', { class: 'text-sm font-mono bg-muted px-2 py-0.5 rounded' }, row.getValue('path')),
  },
  {
    accessorKey: 'views',
    header: ({ column }) =>
      h(Button, {
        variant: 'ghost',
        class: '-ml-4 h-8',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc'),
      }, () => ['Views', h(ArrowUpDown, { class: 'ml-2 h-3 w-3' })]),
    cell: ({ row }) => h('span', { class: 'font-medium' }, (row.getValue('views') as number).toLocaleString()),
  },
  {
    accessorKey: 'uniqueVisitors',
    header: 'Unique Visitors',
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, (row.getValue('uniqueVisitors') as number).toLocaleString()),
  },
  {
    accessorKey: 'avgTime',
    header: 'Avg. Time',
    cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.getValue('avgTime')),
  },
  {
    accessorKey: 'bounceRate',
    header: 'Bounce Rate',
    cell: ({ row }) => {
      const rate = parseFloat(row.getValue('bounceRate'))
      const color = rate < 35 ? 'text-emerald-500' : rate < 45 ? 'text-amber-500' : 'text-rose-500'
      return h('span', { class: color }, row.getValue('bounceRate'))
    },
  },
]
</script>

<template>
  <div class="flex flex-col h-full">
    <PageHeader title="Analytics">
      <template #actions>
        <Button variant="outline" size="sm">Last 30 days</Button>
        <Button size="sm" class="gap-2">
          <TrendingUp class="w-4 h-4" />
          Export
        </Button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 space-y-6 overflow-y-auto">
      <!-- Metrics -->
      <div class="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card v-for="metric in metrics" :key="metric.title" class="border">
          <CardContent class="p-4">
            <div class="flex items-center justify-between mb-2">
              <component :is="metric.icon" class="w-4 h-4 text-muted-foreground" />
              <div class="flex items-center gap-1 text-sm font-medium text-emerald-500">
                <ArrowUpRight class="w-3 h-3" />
                {{ metric.change }}
              </div>
            </div>
            <p class="text-2xl font-semibold">{{ metric.value }}</p>
            <p class="text-sm text-muted-foreground">{{ metric.title }}</p>
          </CardContent>
        </Card>
      </div>

      <!-- Charts -->
      <div class="grid gap-6 lg:grid-cols-7">
        <Card class="lg:col-span-4 border">
          <CardHeader>
            <div class="flex items-center justify-between">
              <div>
                <CardTitle>Traffic Overview</CardTitle>
                <CardDescription>Website traffic for the last 30 days</CardDescription>
              </div>
              <div class="flex items-center gap-1.5 text-sm text-muted-foreground">
                <span class="w-2 h-2 rounded-full bg-primary" />
                Visitors
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div class="h-[180px] flex items-end justify-between gap-2 px-2 pt-4 pb-2 rounded-lg border bg-muted/20">
              <div 
                v-for="(bar, index) in trafficData" 
                :key="index"
                class="flex-1 bg-primary hover:bg-primary/80 rounded-t transition-colors duration-200"
                :style="{ height: `${bar}%` }"
              />
            </div>
          </CardContent>
        </Card>
        
        <Card class="lg:col-span-3 border">
          <CardHeader>
            <div class="flex items-center justify-between">
              <div>
                <CardTitle>Top Countries</CardTitle>
                <CardDescription>Visitors by location</CardDescription>
              </div>
              <Globe class="w-4 h-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div class="space-y-4">
              <div v-for="country in topCountries" :key="country.name" class="flex items-center gap-3">
                <span class="text-lg">{{ country.flag }}</span>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-sm font-medium">{{ country.name }}</span>
                    <span class="text-sm text-muted-foreground">{{ country.visitors.toLocaleString() }}</span>
                  </div>
                  <div class="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div class="h-full bg-primary rounded-full" :style="{ width: `${country.percentage}%` }" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Top Pages -->
      <DataTable
        :columns="columns"
        :data="topPages"
        search-key="path"
        search-placeholder="Search pages..."
      >
        <template #actions>
          <span class="text-sm text-muted-foreground">{{ totalPages }} Pages</span>
        </template>
      </DataTable>
    </div>
  </div>
</template>
