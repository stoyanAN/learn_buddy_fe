// modules/library/components/upload/UploadFileRow.tsx
import {FileText} from 'lucide-react'
import {formatBytes} from '@/shared/utils/file.utils'

interface UploadFileRowProps {
    file: File
    onRemove?: () => void
}

export function UploadFileRow({file, onRemove}: UploadFileRowProps) {
    return (
        <div className="flex items-center gap-3 px-3.5 py-3 bg-accent/7 border border-border/25 rounded-xl mb-4">
            <div
                className="w-9 h-10 rounded-lg bg-accent/15 border border-border/30 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-accent-bright" strokeWidth={1.8}/>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-primary truncate">{file.name}</p>
                <p className="text-[11px] text-muted">{formatBytes(file.size)} · PDF Document</p>
            </div>
            {/*{onRemove && (*/}
            {/*    <button*/}
            {/*        onClick={onRemove}*/}
            {/*        className="text-muted hover:text-danger-text transition-colors p-1 flex-shrink-0"*/}
            {/*    >*/}
            {/*        <X className="w-3.5 h-3.5" strokeWidth={2}/>*/}
            {/*    </button>*/}
            {/*)}*/}
        </div>
    )
}
