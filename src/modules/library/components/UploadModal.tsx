// modules/library/components/upload/UploadModal.tsx
import {useCallback, useState} from 'react';
import {Dialog, DialogContent, DialogHeader, DialogTitle,} from '@/components/ui/dialog';
import {UploadStepFileSelected} from './UploadStepFileSelected';
import {UploadStepSessionChoice} from './UploadStepSessionChoice';
import {UploadStepUploading} from './UploadStepUploading';
import {UploadStepDone} from './UploadStepDone';
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import type {SessionType} from "@/modules/library/types/library.types.ts";
import {validateFile} from "@/shared/utils/file.utils.ts";
import {useUploadPdf} from "@/modules/library/hooks/useUploadPdf.ts";
import {useQueryClient} from "@tanstack/react-query";
import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";
import {Upload} from "lucide-react";

type ModalStep = 'select-file' | 'file-selected' | 'session-choice' | 'uploading' | 'done'

const STEP_TITLES: Record<ModalStep, string> = {
    'select-file': 'Pick file',
    'file-selected': 'Upload File',
    'session-choice': 'How would you like to use this file?',
    'uploading': 'Uploading',
    'done': 'Upload complete',
};

const UPLOAD_STEP_LABELS = [
    {threshold: 0, label: 'Uploading to server...'},
    {threshold: 60, label: 'Extracting text...'},
    {threshold: 80, label: 'Generating embeddings...'},
    {threshold: 95, label: 'Finalising...'},
];

interface UploadModalProps {
    open: boolean;
    existingFiles: PdfFile[];
    onClose: () => void;
    onDone: (file: PdfFile) => void;
    initialFile?: File | null;
}

export function UploadModal({
                                open,
                                initialFile,
                                existingFiles,
                                onClose,
                                onDone,
                            }: UploadModalProps) {
    const queryClient = useQueryClient();
    const [step, setStep] = useState<ModalStep>('file-selected');
    const [sessionType, setSessionType] = useState<SessionType>('store');
    const [validationError, setValidationError] = useState<string | null>(null);
    const [isDuplicate, setIsDuplicate] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadedFile, setUploadedFile] = useState<PdfFile | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(initialFile || null);
    const abortController = new AbortController();
    const {mutate: uploadPdf, isPending} = useUploadPdf();

    const uploadStepLabel = [...UPLOAD_STEP_LABELS]
        .reverse()
        .find(s => uploadProgress >= s.threshold)?.label ?? '';


    const handleFileSelection = useCallback((e) => {
        e.preventDefault();
        const file = e.target.files?.[0];

        console.log(file);
        if (!file) return;
        const error = validateFile(file);

        if (error) {
            setValidationError(error);
            return;
        }
        setSelectedFile(file);
        setIsDuplicate(existingFiles.some(f => f.fileName === file!.name));
        setValidationError(null);
        setStep('file-selected');
    }, [existingFiles]);


    const handleSessionConfirm = () => {
        if (!selectedFile) return;
        if (sessionType === 'store') {
            setStep('uploading');

            uploadPdf({
                file: selectedFile,
                onProgress: (progressInPercentage: number) => {
                    if (progressInPercentage === 100) {
                        return;
                    }
                    setUploadProgress(progressInPercentage);
                },
                controller: abortController
            }, {
                onSuccess: (uploaded) => {
                    setUploadedFile(uploaded);
                    setStep('done');
                    setUploadProgress(100);
                    queryClient.invalidateQueries({
                        queryKey: [LIBRARY_REQUEST_KEYS.ALL_FILES],
                    });
                    onDone(uploaded);
                },
            });
        } else {
            onClose();
        }
    };

    const handleClose = () => {
        if (isPending) {
            return;
        }

        setStep('select-file');
        setValidationError(null);
        setIsDuplicate(false);
        setUploadProgress(0);
        setUploadedFile(null);
        setSelectedFile(null);
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="bg-surface border-border/20 max-w-md p-0 gap-0">

                <DialogHeader className="px-5 py-4 border-b border-border/20">
                    <DialogTitle className="text-[15px] font-semibold text-heading">
                        {STEP_TITLES[step]}
                    </DialogTitle>
                </DialogHeader>

                <div className="px-5 py-5">
                    {!selectedFile && <label
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border/30 text-secondary text-[13px] font-medium cursor-pointer transition-all duration-150 hover:border-border/50 hover:bg-accent/[4%] hover:text-primary">
                        <Upload className="w-3.5 h-3.5" strokeWidth={2}/>
                        Choose file
                        <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            onChange={handleFileSelection}
                        />
                    </label>
                    }
                    {selectedFile && step === 'file-selected' && (
                        <UploadStepFileSelected
                            file={selectedFile}
                            validationError={validationError}
                            isDuplicate={isDuplicate}
                            onContinue={() => setStep('session-choice')}
                            onCancel={handleClose}
                        />
                    )}
                    {selectedFile && step === 'session-choice' && (
                        <UploadStepSessionChoice
                            file={selectedFile}
                            sessionType={sessionType}
                            onSessionTypeChange={setSessionType}
                            onConfirm={handleSessionConfirm}
                            onBack={() => setStep('file-selected')}
                        />
                    )}
                    {selectedFile && step === 'uploading' && (
                        <UploadStepUploading
                            file={selectedFile}
                            progress={uploadProgress}
                            stepLabel={uploadStepLabel}
                        />
                    )}
                    {selectedFile && step === 'done' && uploadedFile && (
                        <UploadStepDone
                            file={selectedFile}
                            uploadedFile={uploadedFile}
                            onClose={handleClose}
                        />
                    )}
                </div>

            </DialogContent>
        </Dialog>
    );
}
