import {
    Home,
    Settings,
    Users,
    FileText,
    BarChart,
    HelpCircle,
    Palette,
    type LucideIcon
} from 'lucide-vue-next'

export interface NavItem {
    icon: LucideIcon
    label: string
    route: string
    badge?: string | null
}

export interface NavSection {
    title?: string
    items: NavItem[]
}

/**
 * Main navigation items shown at the top of the sidebar
 * Customize this array to add/remove navigation items
 */
export const menuItems: NavItem[] = [
    { icon: Home, label: 'Dashboard', route: '/' },
    { icon: FileText, label: 'Pages', route: '/pages' },
    { icon: Users, label: 'Users', route: '/users' },
    { icon: BarChart, label: 'Analytics', route: '/analytics' },
]

/**
 * Optional section with collapsible group
 * Set to empty array if you don't need sections
 */
export const sectionItems: NavSection = {
    title: 'Settings',
    items: [
        { icon: Palette, label: 'Appearance', route: '/appearance' },
        { icon: Settings, label: 'Settings', route: '/settings' },
    ]
}

/**
 * Bottom navigation items (typically Help, Support, etc.)
 */
export const bottomItems: NavItem[] = [
    { icon: HelpCircle, label: 'Help', route: '/help' },
]

/**
 * App branding configuration
 */
export const appConfig = {
    name: 'Vue Admin',
    logo: null, // Add your logo component here
}
