import type {PdfFile, PdfFileExtended} from "@/modules/library/interfaces/pdf-file.interface.ts";
import {LIBRARY_API_URL} from "@/modules/library/constants/library-api-url.const.ts";
import api from "@/shared/services/api.ts";
import type {AxiosProgressEvent} from "axios";
import type {IUploadFilePayload} from "@/modules/library/interfaces/file-upload.interface.ts";

export const libraryService = {
    getAllFiles: (): Promise<PdfFile[]> => api.get(LIBRARY_API_URL.ALL_FILES).then((res) => res.data),
    getFileById: (id: string): Promise<PdfFileExtended> => api.get(`${LIBRARY_API_URL.ALL_FILES}/${id}`).then((res) => res.data),
    uploadFile: (payload: IUploadFilePayload): Promise<PdfFile> => api.post(LIBRARY_API_URL.UPLOAD_FILE, {file: payload.file}, {
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (event: AxiosProgressEvent) => {
            if (!event.total) {
                return;
            }
            const percent = Math.round((event.loaded / event.total) * 100);

            if (payload?.onProgress) {
                payload.onProgress(percent);
            }
        },
        signal: payload?.controller?.signal
    }).then((res) => res.data),
    deleteFile: (id: number): Promise<void> => api.delete(`${LIBRARY_API_URL.ALL_FILES}/${id}`).then((res) => res.data),
} as const;
