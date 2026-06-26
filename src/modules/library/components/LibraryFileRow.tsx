import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import {Eye, FileText, Trash2} from "lucide-react";
import {formatBytes} from "@/shared/utils/file.utils.ts";
import {formatDate} from "@/shared/utils/time.utils.ts";
import {Button} from "@/components/ui/button.tsx";

interface LibraryFileRowProps {
    file: PdfFile
    onOpen: (file: PdfFile) => void
    onDelete: (file: PdfFile) => void
}

export function LibraryFileRow({file, onOpen, onDelete}: LibraryFileRowProps) {
    const isStore = file.sessionType === 'store'

    return (
        <div
            className="group flex items-center gap-3 px-3.5 py-3 bg-surface border border-border/15 rounded-xl cursor-pointer transition-all duration-150 hover:border-border/35 hover:bg-accent/[3%]"
            onClick={() => onOpen(file)}
        >
            {/* Icon */}
            <div className={`w-9 h-[42px] rounded-lg flex items-center justify-center border flex-shrink-0 ${
                isStore
                    ? 'bg-accent/12 border-border/25'
                    : 'bg-success-subtle border-success/25'
            }`}>
                <FileText
                    className={`w-4 h-4 ${isStore ? 'text-accent-bright' : 'text-success'}`}
                    strokeWidth={1.8}
                />
            </div>

            {/* Name + meta */}
            <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-primary truncate mb-0.5">
                    {file.fileName}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>{formatBytes(file.fileSize)}</span>
                    <span>·</span>
                    <span>PDF</span>
                </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
                {/* Badge */}
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                    isStore
                        ? 'bg-accent/15 text-accent-glow border-border/25'
                        : 'bg-success-subtle text-success border-success/25'
                }`}>
          {isStore ? 'Store & Learn' : 'Read only'}
        </span>

                {/* Date */}
                <span className="text-[11.5px] text-muted font-mono">
          {formatDate(file.createdAt)}
        </span>

                {/* Actions — visible on hover */}
                <div
                    className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Button
                        className="w-7 h-7 rounded-lg bg-accent/8 border border-border/20 flex items-center justify-center text-secondary hover:bg-accent hover:text-white hover:border-accent transition-all duration-150"
                        onClick={e => {
                            e.stopPropagation();
                            onOpen(file)
                        }}
                        title="Open"
                    >
                        <Eye className="w-3.5 h-3.5" strokeWidth={2}/>
                    </Button>
                    <Button
                        className="w-7 h-7 rounded-lg bg-accent/8 border border-border/20 flex items-center justify-center text-secondary hover:bg-danger hover:text-white hover:border-danger transition-all duration-150"
                        onClick={e => {
                            e.stopPropagation();
                            onDelete(file)
                        }}
                        title="Delete"
                    >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={2}/>
                    </Button>
                </div>
            </div>
        </div>
    )
}
