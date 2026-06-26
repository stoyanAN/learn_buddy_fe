import type {SessionType} from "@/modules/library/types/library.types.ts";

export interface PdfFile {
    id: number
    fileName: string
    fileSize: number
    sessionType: SessionType
    createdAt: string
    updatedAt: string
}

export interface PdfFileExtended extends PdfFile {
    s3PresignedUrl: string
}
