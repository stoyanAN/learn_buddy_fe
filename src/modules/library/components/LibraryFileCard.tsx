// modules/library/components/LibraryFileCard.tsx
import {Eye, FileText, Trash2} from 'lucide-react'
import {formatBytes} from '@/shared/utils/file.utils'
import {formatDate} from '@/shared/utils/time.utils'
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import {Button} from "@/components/ui/button.tsx";
import {useQueryClient} from "@tanstack/react-query";
import {useDeleteFile} from "@/modules/library/hooks/useDeleteFile.ts";
import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";
import {ConfirmDialog} from "@/shared/components/ui/ConfirmDialog.tsx";
import {useState} from "react";

interface LibraryFileCardProps {
    file: PdfFile
    onOpen: (file: PdfFile) => void
    onDelete: (file: PdfFile) => void
}

export function LibraryFileCard({file, onOpen, onDelete}: LibraryFileCardProps) {
    const queryClient = useQueryClient();
    const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
    const isStore = file.sessionType === 'store'
    const {mutate: deleteFile} = useDeleteFile();

    const handleFileDelete = () => {
        deleteFile(file.id, {
            onSuccess: (result) => {
                console.log(result, ' result ');
                queryClient.invalidateQueries({
                    queryKey: [LIBRARY_REQUEST_KEYS.ALL_FILES]
                })
                onDelete(file);
            }
        })
    }

    return (
        <>
            <div
                className="group relative bg-surface border border-border/15 rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:border-border/35 hover:bg-accent/[3%] hover:-translate-y-px"
                onClick={() => onOpen(file)}
            >
                {/* Thumbnail area */}
                <div className={`h-24 flex items-center justify-center border-b border-border/15 relative ${
                    isStore ? 'bg-raised' : 'bg-success-subtle/30'
                }`}>
                    <div className={`w-10 h-12 rounded-lg flex items-center justify-center border ${
                        isStore
                            ? 'bg-accent/15 border-border/30'
                            : 'bg-success-subtle border-success/25'
                    }`}>
                        <FileText
                            className={`w-[18px] h-[18px] ${isStore ? 'text-accent-bright' : 'text-success'}`}
                            strokeWidth={1.8}
                        />
                    </div>

                    {/* Session type badge */}
                    <div
                        className={`absolute top-2 right-2 text-[9.5px] font-semibold px-1.5 py-0.5 rounded-full border ${
                            isStore
                                ? 'bg-accent/20 text-accent-glow border-border/30'
                                : 'bg-success-subtle text-success border-success/25'
                        }`}>
                        {isStore ? 'Store & Learn' : 'Read only'}
                    </div>

                    {/* Hover actions */}
                    <div
                        className="absolute top-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Button
                            className="w-7 h-7 rounded-lg bg-base/80 border border-border/20 flex items-center justify-center text-secondary hover:bg-accent hover:text-white hover:border-accent transition-all duration-150"
                            onClick={e => {
                                e.stopPropagation();
                                onOpen(file)
                            }}
                            title="Open"
                        >
                            <Eye className="w-3 h-3" strokeWidth={2}/>
                        </Button>
                        <Button
                            className="w-7 h-7 rounded-lg bg-base/80 border border-border/20 flex items-center justify-center text-secondary hover:bg-danger hover:text-white hover:border-danger transition-all duration-150"
                            onClick={e => {
                                e.stopPropagation();
                                setConfirmOpen(true);
                                // onDelete(file)
                            }}
                            title="Delete"
                        >
                            <Trash2 className="w-3 h-3" strokeWidth={2}/>
                        </Button>
                    </div>
                </div>

                {/* File info */}
                <div className="p-3">
                    <p className="text-[13px] font-medium text-primary truncate mb-0.5">
                        {file.fileName}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-muted">
                        <span>{formatBytes(file.fileSize)}</span>
                        <span className="w-0.5 h-0.5 rounded-full bg-muted"/>
                        <span>{formatDate(file.createdAt)}</span>
                    </div>
                </div>
            </div>
            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete this file?"
                description={`"${file?.fileName}" will be permanently removed from your library.`}
                confirmLabel="Delete"
                destructive={true}
                onConfirm={handleFileDelete}
            />
        </>
    )
}
