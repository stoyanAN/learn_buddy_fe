import {LIBRARY_REQUEST_KEYS} from "@/modules/library/constants/library-request-keys.const.ts";

const LIBRARY_BASE_URL = '/pdfs'; // TODO change in the future to "library"

export const LIBRARY_API_URL = {
    ALL_FILES: `${LIBRARY_BASE_URL}`,
    UPLOAD_FILE: `${LIBRARY_BASE_URL}/${LIBRARY_REQUEST_KEYS.UPLOAD_FILE}`,
};
