// modules/library/components/upload/UploadStepUploading.tsx
import {Button} from '@/components/ui/button'
import {Progress} from '@/components/ui/progress'
import {UploadFileRow} from './UploadFileRow'

interface UploadStepUploadingProps {
    file: File
    progress: number
    stepLabel: string
}

export function UploadStepUploading({file, progress, stepLabel}: UploadStepUploadingProps) {
    return (
        <>
            <UploadFileRow file={file}/>

            <div className="mb-5">
                <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[12px] text-muted font-mono">{stepLabel}</span>
                    <span className="text-[12px] text-accent-glow font-mono">{progress}%</span>
                </div>
                <Progress
                    value={progress}
                    className="h-1 bg-accent/15 [&>div]:bg-gradient-to-r [&>div]:from-accent [&>div]:to-accent-bright"
                />
            </div>

            <Button
                variant="outline"
                className="w-full border-border/20 text-muted opacity-40 cursor-not-allowed"
                disabled
            >
                Cancel upload
            </Button>
        </>
    )
}
