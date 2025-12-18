import { ref, computed, type Ref, type ComputedRef } from 'vue'

interface UsePaginationOptions {
    initialPage?: number
    initialPageSize?: number
    pageSizes?: number[]
}

interface UsePaginationReturn<T> {
    currentPage: Ref<number>
    pageSize: Ref<number>
    totalItems: Ref<number>
    totalPages: ComputedRef<number>
    paginatedData: ComputedRef<T[]>
    pageSizes: number[]
    hasNextPage: ComputedRef<boolean>
    hasPrevPage: ComputedRef<boolean>
    setPage: (page: number) => void
    nextPage: () => void
    prevPage: () => void
    setPageSize: (size: number) => void
    setTotalItems: (total: number) => void
}

/**
 * Composable for handling pagination logic
 * 
 * @example
 * const { 
 *   currentPage, 
 *   pageSize, 
 *   paginatedData, 
 *   nextPage, 
 *   prevPage 
 * } = usePagination(items, { initialPageSize: 10 })
 */
export function usePagination<T>(
    items: Ref<T[]>,
    options: UsePaginationOptions = {}
): UsePaginationReturn<T> {
    const {
        initialPage = 1,
        initialPageSize = 10,
        pageSizes = [10, 20, 50, 100],
    } = options

    const currentPage = ref(initialPage)
    const pageSize = ref(initialPageSize)
    const totalItems = ref(0)

    const totalPages = computed(() => {
        const total = totalItems.value || items.value.length
        return Math.ceil(total / pageSize.value)
    })

    const paginatedData = computed(() => {
        const start = (currentPage.value - 1) * pageSize.value
        const end = start + pageSize.value
        return items.value.slice(start, end)
    })

    const hasNextPage = computed(() => currentPage.value < totalPages.value)
    const hasPrevPage = computed(() => currentPage.value > 1)

    function setPage(page: number) {
        if (page >= 1 && page <= totalPages.value) {
            currentPage.value = page
        }
    }

    function nextPage() {
        if (hasNextPage.value) {
            currentPage.value++
        }
    }

    function prevPage() {
        if (hasPrevPage.value) {
            currentPage.value--
        }
    }

    function setPageSize(size: number) {
        pageSize.value = size
        currentPage.value = 1 // Reset to first page when page size changes
    }

    function setTotalItems(total: number) {
        totalItems.value = total
    }

    return {
        currentPage,
        pageSize,
        totalItems,
        totalPages,
        paginatedData,
        pageSizes,
        hasNextPage,
        hasPrevPage,
        setPage,
        nextPage,
        prevPage,
        setPageSize,
        setTotalItems,
    }
}
