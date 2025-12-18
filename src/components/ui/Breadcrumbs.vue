<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronRight, Home } from 'lucide-vue-next'

interface BreadcrumbItem {
  label: string
  route?: string
}

interface Props {
  items?: BreadcrumbItem[]
  showHome?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showHome: true,
})

const route = useRoute()

// Auto-generate breadcrumbs from route if not provided
const breadcrumbs = computed(() => {
  if (props.items) return props.items
  
  const paths = route.path.split('/').filter(Boolean)
  return paths.map((path, index) => ({
    label: path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' '),
    route: '/' + paths.slice(0, index + 1).join('/'),
  }))
})
</script>

<template>
  <nav class="flex items-center gap-1.5 text-sm text-muted-foreground">
    <RouterLink
      v-if="showHome"
      to="/"
      class="flex items-center hover:text-foreground transition-colors"
    >
      <Home class="w-4 h-4" />
    </RouterLink>
    
    <template v-for="(item, index) in breadcrumbs" :key="index">
      <ChevronRight class="w-4 h-4" />
      <RouterLink
        v-if="item.route && index < breadcrumbs.length - 1"
        :to="item.route"
        class="hover:text-foreground transition-colors"
      >
        {{ item.label }}
      </RouterLink>
      <span v-else class="text-foreground font-medium">
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>
