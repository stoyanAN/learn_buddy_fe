import {useQuery} from "@tanstack/react-query";
import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";
import {libraryService} from "@/modules/library/services/library.service.ts";

export function useLibrary() {
    return useQuery({
        queryKey: [LIBRARY_REQUEST_KEYS.ALL_FILES],
        queryFn: libraryService.getAllFiles,
    })
}
