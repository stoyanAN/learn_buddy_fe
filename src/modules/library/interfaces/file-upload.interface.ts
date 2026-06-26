export interface IUploadFilePayload {
    file: File,
    controller: AbortController
    onProgress?: (percent: number) => void
}
