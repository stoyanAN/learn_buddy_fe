import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import {LibraryFileRow} from "@/modules/library/components/LibraryFileRow.tsx";

interface LibraryListProps {
    files: PdfFile[]
    onOpen: (file: PdfFile) => void
    onDelete: (file: PdfFile) => void
}

export function LibraryList({files, onOpen, onDelete}: LibraryListProps) {
    return (
        <div className="flex flex-col gap-1.5">
            {files.map(file => (
                <LibraryFileRow
                    key={file.id}
                    file={file}
                    onOpen={onOpen}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}
