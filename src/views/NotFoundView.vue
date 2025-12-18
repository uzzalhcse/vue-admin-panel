<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Home, FileQuestion } from 'lucide-vue-next'
</script>

<template>
  <div class="flex flex-col items-center justify-center h-full p-6">
    <div class="text-center max-w-md">
      <div class="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <FileQuestion class="w-12 h-12 text-primary" />
      </div>
      <h1 class="text-4xl font-bold tracking-tight mb-2">404</h1>
      <h2 class="text-xl font-semibold text-muted-foreground mb-4">Page Not Found</h2>
      <p class="text-muted-foreground mb-8">
        The page you're looking for doesn't exist or has been moved. Please check the URL or go back to the dashboard.
      </p>
      <Button size="lg" class="gap-2" @click="$router.push('/')">
        <Home class="w-4 h-4" />
        Back to Dashboard
      </Button>
    </div>
  </div>
</template>
