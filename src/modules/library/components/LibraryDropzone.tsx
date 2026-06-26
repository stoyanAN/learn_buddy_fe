import {type DragEvent, type ReactNode, useCallback, useRef, useState} from "react";
import {Upload} from "lucide-react";
import {validateFile} from "@/shared/utils/file.utils.ts";

interface LibraryDropzoneProps {
    children: ReactNode
    onFileDrop: (file: File) => void
}

export function LibraryDropzone({children, onFileDrop}: LibraryDropzoneProps) {
    const [isDragging, setIsDragging] = useState(false)
    const dragCounter = useRef(0)  // 👈 tracks nested drag enter/leave events

    const handleDragEnter = useCallback((e: DragEvent) => {
        e.preventDefault()
        dragCounter.current++
        if (e.dataTransfer!.items.length > 0) {
            setIsDragging(true)
        }
    }, [])

    const handleDragLeave = useCallback((e: DragEvent) => {
        e.preventDefault()
        dragCounter.current--
        if (dragCounter.current === 0) {
            setIsDragging(false)
        }
    }, [])

    const handleDragOver = useCallback((e: DragEvent) => {
        e.preventDefault()  // 👈 required to allow drop
    }, [])

    const handleDrop = useCallback((e: DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        dragCounter.current = 0

        const file = e.dataTransfer!.files[0]  // 👈 only first file — one at a time
        const errorMessage = validateFile(file);

        if (file && !errorMessage) {
            onFileDrop(file)
        }
    }, [onFileDrop])

    return (
        <div
            className="relative flex-1 flex flex-col"
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            {children}

            {/* Drag overlay — covers entire content area */}
            {isDragging && (
                <div
                    className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-base/80 backdrop-blur-sm border-2 border-dashed border-border/50 rounded-xl m-4 pointer-events-none animate-[fade-up_0.2s_ease]">
                    <div
                        className="w-16 h-16 rounded-2xl bg-accent/15 border border-border/30 flex items-center justify-center">
                        <Upload className="w-7 h-7 text-accent-bright" strokeWidth={1.8}/>
                    </div>
                    <div className="text-center">
                        <p className="text-[15px] font-semibold text-heading mb-1">
                            Drop your PDF here
                        </p>
                        <p className="text-[13px] text-muted">
                            PDF only · Max 25MB
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}
