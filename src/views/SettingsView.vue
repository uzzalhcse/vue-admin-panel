<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import PageHeader from '@/components/layout/PageHeader.vue'
import { User, Bell, Shield, Mail, Save } from 'lucide-vue-next'
</script>

<template>
  <div class="flex flex-col h-full">
    <PageHeader title="Settings">
      <template #actions>
        <Button variant="outline" size="sm">Cancel</Button>
        <Button size="sm" class="gap-2">
          <Save class="w-4 h-4" />
          Save Changes
        </Button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 overflow-y-auto">
      <div class="max-w-3xl mx-auto space-y-6">
        <!-- Profile -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <User class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your personal information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-6">
            <div class="flex items-center gap-6">
              <div class="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-lg font-semibold text-primary">
                UN
              </div>
              <div class="space-y-1">
                <Button variant="outline" size="sm">Change Avatar</Button>
                <p class="text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB</p>
              </div>
            </div>
            <Separator />
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label>First Name</Label>
                <Input placeholder="John" />
              </div>
              <div class="space-y-2">
                <Label>Last Name</Label>
                <Input placeholder="Doe" />
              </div>
              <div class="space-y-2 sm:col-span-2">
                <Label>Email Address</Label>
                <Input type="email" placeholder="john@example.com" />
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Notifications -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <Bell class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Configure how you receive notifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-2">
            <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div class="flex items-center gap-3">
                <Mail class="w-4 h-4 text-muted-foreground" />
                <div>
                  <p class="text-sm font-medium">Email Notifications</p>
                  <p class="text-xs text-muted-foreground">Receive email updates about your account</p>
                </div>
              </div>
              <Switch :checked="true" />
            </div>
            <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div class="flex items-center gap-3">
                <Bell class="w-4 h-4 text-muted-foreground" />
                <div>
                  <p class="text-sm font-medium">Push Notifications</p>
                  <p class="text-xs text-muted-foreground">Browser push notifications</p>
                </div>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <!-- Security -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <Shield class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your security preferences</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-2">
            <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div>
                <p class="text-sm font-medium">Password</p>
                <p class="text-xs text-muted-foreground">Last changed 3 months ago</p>
              </div>
              <Button variant="outline" size="sm">Change Password</Button>
            </div>
            <div class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div>
                <p class="text-sm font-medium">Two-Factor Authentication</p>
                <p class="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Button variant="outline" size="sm">Enable 2FA</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
