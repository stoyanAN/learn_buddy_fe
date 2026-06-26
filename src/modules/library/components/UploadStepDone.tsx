// modules/library/components/upload/UploadStepDone.tsx
import {Button} from '@/components/ui/button'
import {useNavigate} from 'react-router'
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";

interface UploadStepDoneProps {
    file: File
    uploadedFile: PdfFile
    onClose: () => void
}

export function UploadStepDone({file, uploadedFile, onClose}: UploadStepDoneProps) {
    const navigate = useNavigate()

    return (
        <div className="text-center py-2">
            <div
                className="w-14 h-14 rounded-full bg-success-subtle border border-success/25 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 stroke-success fill-none" strokeWidth={2} strokeLinecap="round"
                     strokeLinejoin="round" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            </div>
            <h3 className="text-[17px] font-bold text-heading mb-2">Ready to study!</h3>
            <p className="text-[13px] text-secondary leading-relaxed mb-5">
                <strong className="text-primary">{file.name}</strong> has been saved to your library. You can now
                generate questions from any page range.
            </p>
            <div className="flex flex-col gap-2">
                <Button
                    className="w-full bg-accent hover:bg-accent-bright text-white"
                    // onClick={() => navigate(`${PATHS.reader}/${uploadedFile.id}`)}
                >
                    Open in reader →
                </Button>
                <Button
                    variant="outline"
                    className="w-full border-border/20 text-secondary"
                    onClick={onClose}
                >
                    Stay in library
                </Button>
            </div>
        </div>
    )
}
