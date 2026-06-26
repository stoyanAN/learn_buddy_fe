import {useMutation} from "@tanstack/react-query";
import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";
import {libraryService} from "@/modules/library/services/library.service.ts";
import type {IUploadFilePayload} from "@/modules/library/interfaces/file-upload.interface.ts";

export function useUploadPdf() {
    return useMutation({
        mutationKey: [LIBRARY_REQUEST_KEYS.UPLOAD_FILE],
        mutationFn: (payload: IUploadFilePayload) => libraryService.uploadFile({...payload}),
    })
}
