# Vue Admin Starter

A modern, highly customizable Vue 3 admin dashboard boilerplate with appearance customization, composables, and production-ready developer experience.

## ✨ Features

### Core
- **Vue 3** with Composition API and `<script setup>`
- **TypeScript** for type safety
- **Vite** with auto-imports (no manual imports needed!)
- **Pinia** for state management
- **Vue Router** with lazy loading
- **TailwindCSS** with CSS variable theming
- **ESLint + Prettier** pre-configured

### UI/UX
- **20+ shadcn-vue components** (button, card, dialog, table, etc.)
- **Appearance customization page** - change colors, fonts, density in one click
- **6 color presets** (Orange, Blue, Green, Purple, Rose, Cyan)
- **Dark/Light/System themes** with persistence
- **Collapsible sidebar** with persistent state
- **Lucide icons**

### Developer Experience
- **Auto-imports** - Vue/Pinia/Router functions auto-imported
- **Path aliases** - @components, @layouts, @views, @stores
- **Composables** - useApi, useLocalStorage, usePagination, useConfirmDialog
- **API layer** - Axios with interceptors and error handling
- **Error boundary** component for graceful error handling

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev    # Opens at http://localhost:3000

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── api/                  # Axios instance with interceptors
│   └── index.ts
├── assets/
│   └── index.css         # CSS variables & theming
├── components/
│   ├── layout/           # PageHeader, PageLayout
│   └── ui/               # 20+ shadcn-vue components
├── composables/          # Reusable composables
│   ├── useApi.ts
│   ├── useLocalStorage.ts
│   ├── usePagination.ts
│   └── useConfirmDialog.ts
├── config/
│   └── navigation.ts     # Sidebar navigation config
├── layouts/
│   └── DashboardLayout.vue
├── stores/
│   ├── theme.ts          # Legacy theme store
│   └── appearance.ts     # Full appearance customization
├── views/                # 7 example views
└── main.ts
```

## 🎨 Appearance Customization

Navigate to **Settings → Appearance** to customize:

| Setting | Options |
|---------|---------|
| Theme Mode | Light / Dark / System |
| Accent Color | 6 presets + custom HSL sliders |
| Font Size | Small / Medium / Large |
| Font Family | Inter / Roboto / System |
| Density | Compact / Default / Comfortable |
| Border Radius | 0px - 16px |
| Sidebar | Collapsed by default toggle |

All settings persist to localStorage automatically!

## 📦 Composables

### useApi
```typescript
const { data, isLoading, error, execute } = useApi(
  () => fetch('/api/users').then(r => r.json()),
  { immediate: true }
)
```

### useLocalStorage
```typescript
const { value, set, remove } = useLocalStorage('key', defaultValue)
```

### usePagination
```typescript
const { paginatedData, nextPage, prevPage, setPageSize } = usePagination(items)
```

### useConfirmDialog
```typescript
const { confirm, isOpen, options, onConfirm, onCancel } = useConfirmDialog()
const confirmed = await confirm({ title: 'Delete?', variant: 'destructive' })
```

## 🔧 Configuration

### Navigation
Edit `src/config/navigation.ts`:
```typescript
export const menuItems = [
  { icon: Home, label: 'Dashboard', route: '/' },
]
```

### Environment
Copy `.env.example` to `.env`:
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

## 🧩 Adding Components

```bash
npx shadcn-vue@latest add [component-name]
```

## 📝 License

MIT
