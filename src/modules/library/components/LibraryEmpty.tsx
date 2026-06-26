import {FileText, Upload} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";

interface LibraryEmptyProps {
    onUploadClick: () => void
}

export default function LibraryEmpty({onUploadClick}: LibraryEmptyProps) {
    return (
        <div className="flex flex-col items-center justify-center flex-1 py-20 text-center">

            <div
                className="w-14 h-14 rounded-xl bg-accent/10 border border-border/20 flex items-center justify-center mb-5">
                <FileText className="w-6 h-6 text-accent-bright" strokeWidth={1.8}/>
            </div>

            <h2 className="text-[15px] font-semibold text-heading mb-2">
                No files yet
            </h2>

            <p className="text-[13px] text-muted leading-relaxed max-w-[260px] mb-6">
                Upload your first PDF to start learning. Drag and drop it anywhere on this page or click the button
                below.
            </p>

            <Button
                onClick={onUploadClick}
                className="bg-accent hover:bg-accent-bright text-white gap-2"
            >
                <Upload className="w-3.5 h-3.5" strokeWidth={2}/>
                Upload your first PDF
            </Button>

        </div>
    )
}
