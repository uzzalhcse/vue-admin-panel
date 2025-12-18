import { ref, watch, computed } from 'vue'
import { defineStore } from 'pinia'

export interface AppearanceSettings {
    // Theme
    theme: 'light' | 'dark' | 'system'

    // Primary color (HSL)
    primaryHue: number
    primarySaturation: number
    primaryLightness: number

    // Border radius
    borderRadius: number

    // Sidebar
    sidebarCollapsed: boolean
    sidebarMobileOpen: boolean

    // Typography
    fontFamily: 'inter' | 'roboto' | 'system'

    // Animations
    animationSpeed: 'none' | 'reduced' | 'normal' | 'smooth'
}

export interface ThemePreset {
    name: string
    primaryHue: number
    primarySaturation: number
    primaryLightness: number
}

export const themePresets: ThemePreset[] = [
    { name: 'Orange', primaryHue: 27, primarySaturation: 96, primaryLightness: 61 },
    { name: 'Blue', primaryHue: 221, primarySaturation: 83, primaryLightness: 53 },
    { name: 'Green', primaryHue: 142, primarySaturation: 76, primaryLightness: 36 },
    { name: 'Purple', primaryHue: 262, primarySaturation: 83, primaryLightness: 58 },
    { name: 'Rose', primaryHue: 346, primarySaturation: 77, primaryLightness: 50 },
    { name: 'Cyan', primaryHue: 189, primarySaturation: 94, primaryLightness: 43 },
]

const defaultSettings: AppearanceSettings = {
    theme: 'system',
    primaryHue: 27,
    primarySaturation: 96,
    primaryLightness: 61,
    borderRadius: 8,
    sidebarCollapsed: false,
    sidebarMobileOpen: false,
    fontFamily: 'system',
    animationSpeed: 'normal',
}

const STORAGE_KEY = 'appearance-settings'

function loadSettings(): AppearanceSettings {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            return { ...defaultSettings, ...JSON.parse(stored) }
        }
    } catch (e) {
        console.error('Failed to load appearance settings', e)
    }
    return { ...defaultSettings }
}

export const useAppearanceStore = defineStore('appearance', () => {
    const settings = ref<AppearanceSettings>(loadSettings())

    const isDark = computed(() => {
        if (settings.value.theme === 'system') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches
        }
        return settings.value.theme === 'dark'
    })

    function applySettings() {
        const root = document.documentElement

        // Theme
        if (isDark.value) {
            root.classList.add('dark')
        } else {
            root.classList.remove('dark')
        }

        // Primary color
        root.style.setProperty('--primary', `${settings.value.primaryHue} ${settings.value.primarySaturation}% ${settings.value.primaryLightness}%`)
        root.style.setProperty('--ring', `${settings.value.primaryHue} ${settings.value.primarySaturation}% ${settings.value.primaryLightness}%`)
        root.style.setProperty('--sidebar-ring', `${settings.value.primaryHue} ${settings.value.primarySaturation}% ${settings.value.primaryLightness}%`)

        // Border radius
        root.style.setProperty('--radius', `${settings.value.borderRadius / 16}rem`)

        // Font family
        const fontFamilyMap = {
            inter: "'Inter', system-ui, sans-serif",
            roboto: "'Roboto', system-ui, sans-serif",
            system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }
        root.style.fontFamily = fontFamilyMap[settings.value.fontFamily]

        // Animation speed
        root.classList.remove('reduce-motion', 'no-motion', 'smooth-motion')
        if (settings.value.animationSpeed === 'none') {
            root.classList.add('no-motion')
        } else if (settings.value.animationSpeed === 'reduced') {
            root.classList.add('reduce-motion')
        } else if (settings.value.animationSpeed === 'smooth') {
            root.classList.add('smooth-motion')
        }
    }

    function saveSettings() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value))
    }

    watch(settings, () => {
        applySettings()
        saveSettings()
    }, { deep: true })

    function updateSetting<K extends keyof AppearanceSettings>(key: K, value: AppearanceSettings[K]) {
        settings.value[key] = value
    }

    function setTheme(theme: AppearanceSettings['theme']) {
        settings.value.theme = theme
    }

    function applyPreset(preset: ThemePreset) {
        settings.value.primaryHue = preset.primaryHue
        settings.value.primarySaturation = preset.primarySaturation
        settings.value.primaryLightness = preset.primaryLightness
    }

    function toggleSidebar() {
        settings.value.sidebarCollapsed = !settings.value.sidebarCollapsed
    }

    function toggleMobileSidebar() {
        settings.value.sidebarMobileOpen = !settings.value.sidebarMobileOpen
    }

    function closeMobileSidebar() {
        settings.value.sidebarMobileOpen = false
    }

    function resetToDefaults() {
        settings.value = { ...defaultSettings }
    }

    function init() {
        applySettings()
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
            if (settings.value.theme === 'system') {
                applySettings()
            }
        })
    }

    return {
        settings,
        isDark,
        themePresets,
        updateSetting,
        setTheme,
        applyPreset,
        toggleSidebar,
        toggleMobileSidebar,
        closeMobileSidebar,
        resetToDefaults,
        init,
    }
})
