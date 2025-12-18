<script setup lang="ts">
import { HelpCircle } from 'lucide-vue-next'

interface Props {
  title: string
  showHelpIcon?: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="px-6 pt-5 pb-4">
    <!-- Title Row -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <h1 class="text-xl font-semibold">{{ title }}</h1>
        <HelpCircle v-if="showHelpIcon" class="w-4 h-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
      </div>
      <div class="flex items-center gap-3">
        <slot name="actions" />
      </div>
    </div>
    
    <!-- Tabs Row - only if tabs exist, with border -->
    <div v-if="$slots.tabs" class="flex items-center gap-6 mt-3 border-b border-border">
      <slot name="tabs" />
    </div>
  </div>
</template>
