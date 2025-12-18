<script setup lang="ts">
import { ref, onErrorCaptured, type Component } from 'vue'
import { Button } from '@/components/ui/button'
import { AlertTriangle, RotateCcw } from 'lucide-vue-next'

interface Props {
  fallback?: Component
}

defineProps<Props>()

const error = ref<Error | null>(null)
const hasError = ref(false)

onErrorCaptured((err) => {
  error.value = err
  hasError.value = true
  console.error('Error boundary caught:', err)
  return false // Prevent error from propagating
})

function reset() {
  error.value = null
  hasError.value = false
}
</script>

<template>
  <slot v-if="!hasError" />
  
  <div v-else class="flex flex-col items-center justify-center p-8 text-center">
    <component :is="fallback" v-if="fallback" :error="error" @reset="reset" />
    
    <template v-else>
      <div class="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
        <AlertTriangle class="w-8 h-8 text-destructive" />
      </div>
      <h2 class="text-lg font-semibold mb-2">Something went wrong</h2>
      <p class="text-sm text-muted-foreground mb-4 max-w-md">
        {{ error?.message || 'An unexpected error occurred' }}
      </p>
      <Button variant="outline" class="gap-2" @click="reset">
        <RotateCcw class="w-4 h-4" />
        Try Again
      </Button>
    </template>
  </div>
</template>
