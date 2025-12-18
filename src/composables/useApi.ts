import { ref, type Ref } from 'vue'

interface UseApiOptions<T> {
    immediate?: boolean
    initialData?: T
    onSuccess?: (data: T) => void
    onError?: (error: Error) => void
}

interface UseApiReturn<T> {
    data: Ref<T | null>
    error: Ref<Error | null>
    isLoading: Ref<boolean>
    execute: (...args: unknown[]) => Promise<T | null>
    reset: () => void
}

/**
 * Composable for handling async API calls with loading and error states
 * 
 * @example
 * const { data, isLoading, error, execute } = useApi(
 *   () => fetch('/api/users').then(r => r.json())
 * )
 * 
 * // Execute immediately
 * execute()
 * 
 * // Or use with immediate: true option
 * const { data } = useApi(fetchUsers, { immediate: true })
 */
export function useApi<T>(
    fn: (...args: unknown[]) => Promise<T>,
    options: UseApiOptions<T> = {}
): UseApiReturn<T> {
    const { immediate = false, initialData = null, onSuccess, onError } = options

    const data = ref<T | null>(initialData) as Ref<T | null>
    const error = ref<Error | null>(null)
    const isLoading = ref(false)

    async function execute(...args: unknown[]): Promise<T | null> {
        isLoading.value = true
        error.value = null

        try {
            const result = await fn(...args)
            data.value = result
            onSuccess?.(result)
            return result
        } catch (e) {
            const err = e instanceof Error ? e : new Error(String(e))
            error.value = err
            onError?.(err)
            return null
        } finally {
            isLoading.value = false
        }
    }

    function reset() {
        data.value = initialData
        error.value = null
        isLoading.value = false
    }

    if (immediate) {
        execute()
    }

    return {
        data,
        error,
        isLoading,
        execute,
        reset,
    }
}
