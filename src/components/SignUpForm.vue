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
    toast.success('Account created successfully', {
      description: 'Redirecting to login...',
    })
    router.push('/login')
  }, 1500)
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit="onSubmit">
    <div class="flex flex-col items-center gap-2 text-center">
      <h1 class="text-2xl font-bold">
        Create an account
      </h1>
      <p class="text-muted-foreground text-sm text-balance">
        Enter your email below to create your account
      </p>
    </div>
    <div class="grid gap-6">
      <div class="grid gap-2">
        <Label for="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="John Doe"
          required
          :disabled="isLoading"
        />
      </div>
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
      <div class="grid gap-2">
        <Label for="password">Password</Label>
        <Input 
          id="password" 
          type="password" 
          required 
          :disabled="isLoading" 
          v-model="password"
        />
      </div>
      <div class="grid gap-2">
        <Label for="confirm-password">Confirm Password</Label>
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
        Sign Up
      </Button>
      <div class="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
        <span class="relative z-10 bg-background px-2 text-muted-foreground">
          Or continue with
        </span>
      </div>
      <Button variant="outline" class="w-full" :disabled="isLoading">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="mr-2 h-4 w-4">
          <path
            d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.333.533 12S5.867 24 12.48 24c3.44 0 6.013-1.133 8.053-3.24 2.067-2.107 2.667-5.227 2.667-7.24 0-.587-.04-1.027-.107-1.44H12.48z"
            fill="currentColor"
          />
        </svg>
        Sign up with Google
      </Button>
    </div>
    <div class="text-center text-sm">
      Already have an account?
      <a href="/login" class="underline underline-offset-4">
        Login
      </a>
    </div>
  </form>
</template>
