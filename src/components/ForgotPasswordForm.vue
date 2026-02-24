<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-vue-next'

interface Props {
  class?: string
}

const props = defineProps<Props>()
const router = useRouter()
const isLoading = ref(false)

async function onSubmit(event: Event) {
  event.preventDefault()
  isLoading.value = true

  setTimeout(() => {
    isLoading.value = false
    toast.success('Reset link sent', {
      description: 'Check your email for the reset link.',
    })
    // Simulate clicking the link in email
    setTimeout(() => {
        router.push('/reset-password')
    }, 2000)
  }, 1500)
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit="onSubmit">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">
        Reset Password
      </h1>
      <p class="text-muted-foreground text-sm text-balance">
        Enter your email to receive a password reset link
      </p>
    </div>
    <div class="grid gap-6">
      <div class="grid gap-2">
        <Label for="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="m@example.com"
          required
          :disabled="isLoading"
        />
      </div>
      <Button type="submit" class="w-full" :disabled="isLoading">
        <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
        Send Reset Link
      </Button>
    </div>
    <div class="text-center text-sm">
      Remember your password?
      <a href="/login" class="underline underline-offset-4">
        Back to Login
      </a>
    </div>
  </form>
</template>
