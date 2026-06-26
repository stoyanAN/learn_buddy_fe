import {useMutation} from "@tanstack/react-query";
import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";
import {libraryService} from "@/modules/library/services/library.service.ts";

export function useDeleteFile() {
    return useMutation({
        mutationKey: [LIBRARY_REQUEST_KEYS.DELETE_FILE],
        mutationFn: libraryService.deleteFile,
    })
}
