// modules/library/components/upload/UploadStepFileSelected.tsx
import {Button} from '@/components/ui/button'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {UploadFileRow} from './UploadFileRow'

interface UploadStepFileSelectedProps {
    file: File
    validationError: string | null
    isDuplicate: boolean
    onContinue: () => void
    onCancel: () => void
}

export function UploadStepFileSelected({
                                           file,
                                           validationError,
                                           isDuplicate,
                                           onContinue,
                                           onCancel,
                                       }: UploadStepFileSelectedProps) {
    return (
        <>
            <UploadFileRow file={file} onRemove={onCancel}/>

            {validationError && (
                <Alert className="bg-danger-subtle border-danger/30 mb-4">
                    <AlertDescription className="text-[12px] text-danger-text">
                        {validationError}
                    </AlertDescription>
                </Alert>
            )}

            {isDuplicate && !validationError && (
                <Alert className="bg-warning-subtle border-warning/30 mb-4">
                    <AlertDescription className="text-[12px] text-warning leading-relaxed">
                        <strong className="block mb-0.5">File already in your library</strong>
                        "{file.name}" already exists. You can upload a new copy or open the existing file.
                    </AlertDescription>
                </Alert>
            )}

            {!validationError && (
                <div className="flex flex-col gap-2">
                    <Button
                        className="w-full bg-accent hover:bg-accent-bright text-white"
                        onClick={onContinue}
                    >
                        Continue →
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full border-border/20 text-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </Button>
                </div>
            )}
        </>
    )
}
