<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
  variant?: 'default' | 'circle' | 'card' | 'text'
  width?: string
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <div
    :class="cn(
      'animate-pulse bg-muted rounded',
      variant === 'circle' && 'rounded-full',
      variant === 'card' && 'rounded-lg',
      variant === 'text' && 'h-4 rounded',
      props.class
    )"
    :style="{
      width: width,
      height: height,
    }"
  />
</template>
