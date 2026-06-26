// modules/library/components/LibraryGrid.tsx
import {LibraryFileCard} from './LibraryFileCard'
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";

interface LibraryGridProps {
    files: PdfFile[]
    onOpen: (file: PdfFile) => void
    onDelete: (file: PdfFile) => void
}

export function LibraryGrid({files, onOpen, onDelete}: LibraryGridProps) {
    return (
        <div className="grid grid-cols-3 gap-3">
            {files.map(file => (
                <LibraryFileCard
                    key={file.id}
                    file={file}
                    onOpen={onOpen}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}
