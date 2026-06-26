// shared/components/ConfirmDialog.tsx
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {cn} from "@/lib/utils.ts";

interface ConfirmDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    title: string
    description: string
    confirmLabel?: string
    cancelLabel?: string
    destructive?: boolean
    onConfirm: () => void
}

export function ConfirmDialog({
                                  open,
                                  onOpenChange,
                                  title,
                                  description,
                                  confirmLabel = 'Confirm',
                                  cancelLabel = 'Cancel',
                                  destructive = false,
                                  onConfirm,
                              }: ConfirmDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent size='sm'>
                <AlertDialogHeader className='flex flex-col align-center justify-items-center'>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{description}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel size='sm'
                                       className='cursor-pointer hover:bg-accent-bright'>{cancelLabel}</AlertDialogCancel>
                    <AlertDialogAction size='sm'
                                       onClick={onConfirm}
                                       className={cn(
                                           'cursor-pointer',
                                           '',
                                           destructive ? 'bg-danger hover:bg-danger/80' : ''
                                       )}
                    >
                        {confirmLabel}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
