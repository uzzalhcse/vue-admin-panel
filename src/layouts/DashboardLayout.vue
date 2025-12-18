<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAppearanceStore } from '@/stores/appearance'
import {
  ChevronDown,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Workflow,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-vue-next'
import { menuItems, sectionItems, bottomItems, appConfig } from '@/config/navigation'

const route = useRoute()
const appearanceStore = useAppearanceStore()
const sectionOpen = ref(true)
const isMobile = ref(false)

function checkMobile() {
  isMobile.value = window.innerWidth < 1024
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

const isCollapsed = computed({
  get: () => appearanceStore.settings.sidebarCollapsed,
  set: (value) => appearanceStore.updateSetting('sidebarCollapsed', value)
})

const isMobileOpen = computed(() => appearanceStore.settings.sidebarMobileOpen)

watch(() => route.path, () => {
  if (isMobile.value) {
    appearanceStore.closeMobileSidebar()
  }
})

const isActive = (routePath: string) => {
  if (routePath === '/') return route.path === '/'
  return route.path.startsWith(routePath)
}

const toggleSidebar = () => {
  if (isMobile.value) {
    appearanceStore.toggleMobileSidebar()
  } else {
    appearanceStore.toggleSidebar()
  }
}
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-background">
    <!-- Mobile Overlay -->
    <Transition name="fade">
      <div 
        v-if="isMobile && isMobileOpen"
        class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        @click="appearanceStore.closeMobileSidebar()"
      />
    </Transition>

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed left-0 top-0 z-50 h-screen transition-all duration-200 bg-sidebar border-r border-sidebar-border flex flex-col',
        !isMobile && (isCollapsed ? 'w-16' : 'w-56'),
        isMobile && 'w-64',
        isMobile && (isMobileOpen ? 'translate-x-0' : '-translate-x-full'),
      ]"
    >
      <!-- Mobile Close -->
      <button 
        v-if="isMobile"
        @click="appearanceStore.closeMobileSidebar()"
        class="absolute top-3 right-3 p-1.5 hover:bg-sidebar-accent rounded-md lg:hidden"
      >
        <X class="w-4 h-4" />
      </button>

      <!-- User -->
      <div v-if="!isCollapsed || isMobile" class="p-3 border-b border-sidebar-border">
        <button class="w-full flex items-center gap-2.5 p-2 rounded-md hover:bg-sidebar-accent transition-colors">
          <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary shrink-0">
            U
          </div>
          <div class="flex-1 text-left min-w-0">
            <div class="text-sm font-medium truncate">User Name</div>
            <div class="text-xs text-muted-foreground truncate">user@example.com</div>
          </div>
          <ChevronDown class="w-4 h-4 text-muted-foreground shrink-0" />
        </button>
      </div>
      <div v-else class="p-2 border-b border-sidebar-border flex justify-center">
        <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary">U</div>
      </div>

      <!-- Search -->
      <div v-if="!isCollapsed || isMobile" class="p-3 border-b border-sidebar-border">
        <div class="relative">
          <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            class="w-full pl-9 pr-10 py-1.5 text-sm bg-background border border-sidebar-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <kbd class="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono bg-muted text-muted-foreground rounded border hidden sm:inline">⌘K</kbd>
        </div>
      </div>
      <div v-else class="p-2 border-b border-sidebar-border flex justify-center">
        <button class="p-2 hover:bg-sidebar-accent rounded-md"><Search class="w-4 h-4 text-muted-foreground" /></button>
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto py-2 scrollbar-hide">
        <div class="px-2 space-y-0.5">
          <RouterLink
            v-for="item in menuItems"
            :key="item.route"
            :to="item.route"
            :class="[
              'group flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive(item.route) ? 'bg-sidebar-accent text-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground',
              !isMobile && isCollapsed && 'justify-center px-2'
            ]"
          >
            <component :is="item.icon" class="w-4 h-4 shrink-0" />
            <span v-if="!isCollapsed || isMobile">{{ item.label }}</span>
          </RouterLink>
        </div>

        <div v-if="sectionItems.items.length > 0" class="mt-4">
          <button
            v-if="(!isCollapsed || isMobile) && sectionItems.title"
            @click="sectionOpen = !sectionOpen"
            class="w-full flex items-center justify-between px-4 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground"
          >
            <span>{{ sectionItems.title }}</span>
            <ChevronRight :class="['w-3 h-3 transition-transform', sectionOpen && 'rotate-90']" />
          </button>
          
          <div v-if="sectionOpen || (!isMobile && isCollapsed)" class="px-2 space-y-0.5 mt-1">
            <RouterLink
              v-for="item in sectionItems.items"
              :key="item.route"
              :to="item.route"
              :class="[
                'group flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive(item.route) ? 'bg-sidebar-accent text-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground',
                !isMobile && isCollapsed && 'justify-center px-2'
              ]"
            >
              <component :is="item.icon" class="w-4 h-4 shrink-0" />
              <span v-if="!isCollapsed || isMobile">{{ item.label }}</span>
            </RouterLink>
          </div>
        </div>

        <div class="mt-4 px-2 space-y-0.5">
          <RouterLink
            v-for="item in bottomItems"
            :key="item.route"
            :to="item.route"
            :class="[
              'group flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive(item.route) ? 'bg-sidebar-accent text-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground',
              !isMobile && isCollapsed && 'justify-center px-2'
            ]"
          >
            <component :is="item.icon" class="w-4 h-4 shrink-0" />
            <span v-if="!isCollapsed || isMobile">{{ item.label }}</span>
          </RouterLink>
        </div>
      </nav>

      <!-- Footer -->
      <div class="border-t border-sidebar-border">
        <div v-if="!isCollapsed || isMobile" class="p-3 flex items-center justify-between">
          <span class="text-sm text-muted-foreground">Theme</span>
          <button @click="appearanceStore.setTheme(appearanceStore.isDark ? 'light' : 'dark')" class="p-2 hover:bg-sidebar-accent rounded-md">
            <Sun v-if="appearanceStore.isDark" class="w-4 h-4" />
            <Moon v-else class="w-4 h-4" />
          </button>
        </div>
        <div v-else class="p-2 flex justify-center">
          <button @click="appearanceStore.setTheme(appearanceStore.isDark ? 'light' : 'dark')" class="p-2 hover:bg-sidebar-accent rounded-md">
            <Sun v-if="appearanceStore.isDark" class="w-4 h-4" />
            <Moon v-else class="w-4 h-4" />
          </button>
        </div>

        <div v-if="!isMobile" class="p-3 flex items-center justify-between border-t border-sidebar-border">
          <div v-if="!isCollapsed" class="flex items-center gap-2">
            <Workflow class="w-5 h-5 text-primary" />
            <span class="text-sm font-semibold">{{ appConfig.name }}</span>
          </div>
          <button @click="toggleSidebar" class="p-2 hover:bg-sidebar-accent rounded-md" :class="isCollapsed && 'mx-auto'">
            <ChevronLeft v-if="!isCollapsed" class="w-4 h-4" />
            <ChevronRight v-else class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <div :class="['flex flex-1 flex-col transition-all duration-200 min-w-0', !isMobile && (isCollapsed ? 'lg:ml-16' : 'lg:ml-56')]">
      <!-- Mobile Header -->
      <header v-if="isMobile" class="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-md border-b border-border">
        <button @click="toggleSidebar" class="p-2 hover:bg-muted rounded-md"><Menu class="w-5 h-5" /></button>
        <div class="flex items-center gap-2">
          <Workflow class="w-5 h-5 text-primary" />
          <span class="font-semibold">{{ appConfig.name }}</span>
        </div>
        <button class="p-2 hover:bg-muted rounded-md"><Bell class="w-5 h-5" /></button>
      </header>

      <main class="flex-1 overflow-y-auto bg-background">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
