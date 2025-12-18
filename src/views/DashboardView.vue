<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHeader from '@/components/layout/PageHeader.vue'
import { TrendingUp, Users, FileText, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-vue-next'

const stats = [
  { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: TrendingUp, trend: 'up' },
  { title: 'Active Users', value: '2,350', change: '+180.1%', icon: Users, trend: 'up' },
  { title: 'Documents', value: '12,234', change: '+19%', icon: FileText, trend: 'up' },
  { title: 'Active Now', value: '+573', change: '-3.2%', icon: Activity, trend: 'down' },
]

const recentActivity = [
  { user: 'Sarah Chen', action: 'Created new project', time: '2 min ago', avatar: 'SC' },
  { user: 'Mike Johnson', action: 'Uploaded 3 files', time: '15 min ago', avatar: 'MJ' },
  { user: 'Emily Davis', action: 'Completed review', time: '1 hour ago', avatar: 'ED' },
  { user: 'Alex Turner', action: 'Updated settings', time: '2 hours ago', avatar: 'AT' },
]

const chartBars = [35, 58, 42, 68, 52, 75, 62, 85, 48, 92, 55, 78]
</script>

<template>
  <div class="flex flex-col h-full">
    <PageHeader title="Dashboard">
      <template #actions>
        <Button variant="outline" size="sm">Download Report</Button>
        <Button size="sm">Create New</Button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 space-y-6 overflow-y-auto">
      <!-- Stats -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card 
          v-for="stat in stats" 
          :key="stat.title" 
          class="border"
        >
          <CardHeader class="flex flex-row items-center justify-between pb-2">
            <CardTitle class="text-sm font-medium text-muted-foreground">{{ stat.title }}</CardTitle>
            <component :is="stat.icon" class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-semibold">{{ stat.value }}</div>
            <div class="flex items-center gap-1.5 mt-1">
              <div :class="['flex items-center gap-0.5 text-sm font-medium', stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500']">
                <ArrowUpRight v-if="stat.trend === 'up'" class="w-3.5 h-3.5" />
                <ArrowDownRight v-else class="w-3.5 h-3.5" />
                {{ stat.change }}
              </div>
              <span class="text-sm text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Main -->
      <div class="grid gap-6 lg:grid-cols-7">
        <Card class="lg:col-span-4 border">
          <CardHeader>
            <div class="flex items-center justify-between">
              <div>
                <CardTitle>Overview</CardTitle>
                <CardDescription>Your key metrics at a glance</CardDescription>
              </div>
              <div class="flex gap-1 border rounded-md p-0.5">
                <Button variant="ghost" size="xs" class="text-muted-foreground">Week</Button>
                <Button variant="secondary" size="xs">Month</Button>
                <Button variant="ghost" size="xs" class="text-muted-foreground">Year</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div class="h-[200px] flex items-end justify-between gap-2 px-2 pt-4 pb-2 rounded-lg border bg-muted/20">
              <div 
                v-for="(bar, index) in chartBars" 
                :key="index"
                class="flex-1 bg-primary hover:bg-primary/80 rounded-t transition-colors duration-200"
                :style="{ height: `${bar}%` }"
              />
            </div>
            <div class="flex justify-between mt-3 text-xs text-muted-foreground">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </CardContent>
        </Card>
        
        <Card class="lg:col-span-3 border">
          <CardHeader>
            <div class="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from your team</CardDescription>
              </div>
              <Button variant="link" size="sm" class="text-primary">View all</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div class="space-y-1">
              <div 
                v-for="(item, index) in recentActivity" 
                :key="index" 
                class="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div class="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                  {{ item.avatar }}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-sm">{{ item.user }}</p>
                  <p class="text-sm text-muted-foreground truncate">{{ item.action }}</p>
                </div>
                <span class="text-xs text-muted-foreground whitespace-nowrap">{{ item.time }}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
