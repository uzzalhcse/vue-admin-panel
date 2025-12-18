import { ref } from 'vue'

interface ConfirmDialogOptions {
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    variant?: 'default' | 'destructive'
}

interface UseConfirmDialogReturn {
    isOpen: ReturnType<typeof ref<boolean>>
    options: ReturnType<typeof ref<ConfirmDialogOptions>>
    confirm: (opts?: ConfirmDialogOptions) => Promise<boolean>
    close: () => void
    onConfirm: () => void
    onCancel: () => void
}

/**
 * Composable for managing confirmation dialogs
 * 
 * @example
 * const { isOpen, options, confirm, onConfirm, onCancel } = useConfirmDialog()
 * 
 * // In your component:
 * const handleDelete = async () => {
 *   const confirmed = await confirm({
 *     title: 'Delete Item',
 *     message: 'Are you sure you want to delete this item?',
 *     variant: 'destructive'
 *   })
 *   
 *   if (confirmed) {
 *     // Perform delete
 *   }
 * }
 */
export function useConfirmDialog(): UseConfirmDialogReturn {
    const isOpen = ref(false)
    const options = ref<ConfirmDialogOptions>({
        title: 'Confirm',
        message: 'Are you sure?',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        variant: 'default',
    })

    let resolvePromise: ((value: boolean) => void) | null = null

    function confirm(opts: ConfirmDialogOptions = {}): Promise<boolean> {
        options.value = {
            title: opts.title ?? 'Confirm',
            message: opts.message ?? 'Are you sure?',
            confirmText: opts.confirmText ?? 'Confirm',
            cancelText: opts.cancelText ?? 'Cancel',
            variant: opts.variant ?? 'default',
        }
        isOpen.value = true

        return new Promise<boolean>((resolve) => {
            resolvePromise = resolve
        })
    }

    function close() {
        isOpen.value = false
        resolvePromise?.(false)
        resolvePromise = null
    }

    function onConfirm() {
        isOpen.value = false
        resolvePromise?.(true)
        resolvePromise = null
    }

    function onCancel() {
        close()
    }

    return {
        isOpen,
        options,
        confirm,
        close,
        onConfirm,
        onCancel,
    }
}
