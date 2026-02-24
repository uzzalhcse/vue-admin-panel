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
const password = ref('')
const confirmPassword = ref('')

async function onSubmit(event: Event) {
  event.preventDefault()

  if (password.value !== confirmPassword.value) {
    toast.error('Passwords do not match')
    return
  }

  isLoading.value = true

  setTimeout(() => {
    isLoading.value = false
    toast.success('Password reset successfully', {
      description: 'You can now login with your new password.',
    })
    router.push('/login')
  }, 1500)
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit="onSubmit">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">
        Set new password
      </h1>
      <p class="text-muted-foreground text-sm text-balance">
        Enter your new password below
      </p>
    </div>
    <div class="grid gap-6">
      <div class="grid gap-2">
        <Label for="password">New Password</Label>
        <Input 
          id="password" 
          type="password" 
          required 
          :disabled="isLoading" 
          v-model="password"
        />
      </div>
      <div class="grid gap-2">
        <Label for="confirm-password">Confirm New Password</Label>
        <Input 
          id="confirm-password" 
          type="password" 
          required 
          :disabled="isLoading"
          v-model="confirmPassword"
        />
      </div>
      <Button type="submit" class="w-full" :disabled="isLoading">
        <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
        Reset Password
      </Button>
    </div>
    <div class="text-center text-sm">
      <a href="/login" class="underline underline-offset-4">
        Back to Login
      </a>
    </div>
  </form>
</template>
