import {ALLOWED_FILE_TYPES, ALLOWED_MAX_FILE_SIZE} from "@/shared/constants/file-upload.const.ts";

export function formatBytes(bytes: number): string {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(0)} KB`
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function validateFile(file: File): string | null {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        return 'Only PDF files are supported'
    }

    if (file.size > ALLOWED_MAX_FILE_SIZE) {
        return 'File must be under 25MB'
    }

    return null
}
