<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import PageHeader from '@/components/layout/PageHeader.vue'
import { useAppearanceStore, themePresets } from '@/stores/appearance'
import { Monitor, Moon, Sun, RotateCcw, Check, Palette, Layout } from 'lucide-vue-next'

const appearanceStore = useAppearanceStore()

const themeOptions = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const

const fontFamilyOptions = [
  { value: 'system', label: 'System' },
  { value: 'inter', label: 'Inter' },
  { value: 'roboto', label: 'Roboto' },
] as const

const animationOptions = [
  { value: 'none', label: 'None' },
  { value: 'reduced', label: 'Reduced' },
  { value: 'normal', label: 'Normal' },
  { value: 'smooth', label: 'Smooth' },
] as const

const radiusOptions = [0, 4, 8, 12, 16]

function isCurrentPreset(preset: typeof themePresets[0]) {
  return (
    appearanceStore.settings.primaryHue === preset.primaryHue &&
    appearanceStore.settings.primarySaturation === preset.primarySaturation &&
    appearanceStore.settings.primaryLightness === preset.primaryLightness
  )
}
</script>

<template>
  <div class="flex flex-col h-full">
    <PageHeader title="Appearance">
      <template #actions>
        <Button variant="outline" size="sm" class="gap-2" @click="appearanceStore.resetToDefaults()">
          <RotateCcw class="w-4 h-4" />
          Reset
        </Button>
      </template>
    </PageHeader>

    <div class="flex-1 px-6 pb-6 overflow-y-auto">
      <div class="max-w-3xl mx-auto space-y-6">
        <!-- Theme -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <Sun class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Theme</CardTitle>
                <CardDescription>Choose your preferred color scheme</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div class="grid grid-cols-3 gap-3">
              <button
                v-for="option in themeOptions"
                :key="option.value"
                @click="appearanceStore.setTheme(option.value)"
                :class="[
                  'relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all',
                  appearanceStore.settings.theme === option.value
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent bg-muted/30 hover:border-muted-foreground/20'
                ]"
              >
                <component :is="option.icon" class="w-5 h-5" />
                <span class="text-sm font-medium">{{ option.label }}</span>
                <Check v-if="appearanceStore.settings.theme === option.value" class="absolute top-2 right-2 w-4 h-4 text-primary" />
              </button>
            </div>
          </CardContent>
        </Card>

        <!-- Accent Color -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <Palette class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Accent Color</CardTitle>
                <CardDescription>Choose a color preset or customize</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-6">
            <div class="flex gap-3 flex-wrap">
              <button
                v-for="preset in themePresets"
                :key="preset.name"
                @click="appearanceStore.applyPreset(preset)"
                :class="[
                  'w-9 h-9 rounded-lg transition-all hover:scale-110',
                  isCurrentPreset(preset) && 'ring-2 ring-offset-2 ring-offset-background ring-primary'
                ]"
                :style="{ backgroundColor: `hsl(${preset.primaryHue}, ${preset.primarySaturation}%, ${preset.primaryLightness}%)` }"
                :title="preset.name"
              >
                <Check v-if="isCurrentPreset(preset)" class="w-4 h-4 m-auto text-white drop-shadow" />
              </button>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <div class="flex justify-between">
                <Label>Custom Hue</Label>
                <span class="text-sm text-muted-foreground">{{ appearanceStore.settings.primaryHue }}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                :value="appearanceStore.settings.primaryHue"
                @input="appearanceStore.updateSetting('primaryHue', Number(($event.target as HTMLInputElement).value))"
                class="w-full h-3 rounded-full appearance-none cursor-pointer"
                style="background: linear-gradient(to right, hsl(0, 80%, 50%), hsl(60, 80%, 50%), hsl(120, 80%, 50%), hsl(180, 80%, 50%), hsl(240, 80%, 50%), hsl(300, 80%, 50%), hsl(360, 80%, 50%))"
              />
            </div>
            
            <div class="p-4 rounded-lg bg-muted/30 border">
              <p class="text-sm font-medium mb-3 text-muted-foreground">Preview</p>
              <div class="flex gap-2">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">Secondary</Button>
                <Badge>Badge</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Interface -->
        <Card class="border">
          <CardHeader>
            <div class="flex items-center gap-3">
              <Layout class="w-5 h-5 text-muted-foreground" />
              <div>
                <CardTitle>Interface</CardTitle>
                <CardDescription>Customize border radius, fonts, and animations</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-6">
            <div class="space-y-3">
              <div class="flex justify-between">
                <Label>Border Radius</Label>
                <span class="text-sm text-muted-foreground">{{ appearanceStore.settings.borderRadius }}px</span>
              </div>
              <div class="flex gap-2">
                <button
                  v-for="radius in radiusOptions"
                  :key="radius"
                  @click="appearanceStore.updateSetting('borderRadius', radius)"
                  :class="[
                    'flex-1 h-9 border-2 bg-muted/30 transition-all hover:bg-muted/50',
                    appearanceStore.settings.borderRadius === radius ? 'border-primary' : 'border-transparent'
                  ]"
                  :style="{ borderRadius: `${radius}px` }"
                />
              </div>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label>Font Family</Label>
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="option in fontFamilyOptions"
                  :key="option.value"
                  @click="appearanceStore.updateSetting('fontFamily', option.value)"
                  :class="[
                    'p-3 rounded-lg border-2 transition-all text-center',
                    appearanceStore.settings.fontFamily === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-transparent bg-muted/30 hover:border-muted-foreground/20'
                  ]"
                >
                  <span class="text-sm font-medium">{{ option.label }}</span>
                </button>
              </div>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label>Animations</Label>
              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="option in animationOptions"
                  :key="option.value"
                  @click="appearanceStore.updateSetting('animationSpeed', option.value)"
                  :class="[
                    'p-3 rounded-lg border-2 transition-all text-center',
                    appearanceStore.settings.animationSpeed === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-transparent bg-muted/30 hover:border-muted-foreground/20'
                  ]"
                >
                  <span class="text-sm font-medium">{{ option.label }}</span>
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

<style scoped>
input[type="range"] { -webkit-appearance: none; }
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: hsl(var(--primary));
  cursor: pointer;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
input[type="range"]::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: hsl(var(--primary));
  cursor: pointer;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
</style>
