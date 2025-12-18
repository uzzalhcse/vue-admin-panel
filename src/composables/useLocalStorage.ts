import { ref, watch, type Ref } from 'vue'

/**
 * Composable for reactive localStorage with type safety
 * 
 * @example
 * const { value, set, remove } = useLocalStorage('user-settings', { theme: 'dark' })
 * 
 * // Update value (automatically syncs to localStorage)
 * value.value = { theme: 'light' }
 * 
 * // Or use set method
 * set({ theme: 'dark' })
 * 
 * // Remove from localStorage
 * remove()
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
    const storedValue = localStorage.getItem(key)
    const initial = storedValue ? JSON.parse(storedValue) : defaultValue

    const value: Ref<T> = ref(initial) as Ref<T>

    // Watch for changes and sync to localStorage
    watch(
        value,
        (newValue) => {
            if (newValue === null || newValue === undefined) {
                localStorage.removeItem(key)
            } else {
                localStorage.setItem(key, JSON.stringify(newValue))
            }
        },
        { deep: true }
    )

    function set(newValue: T) {
        value.value = newValue
    }

    function remove() {
        value.value = defaultValue
        localStorage.removeItem(key)
    }

    return {
        value,
        set,
        remove,
    }
}
