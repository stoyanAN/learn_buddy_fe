import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import {useMemo, useState} from "react";
import type {SortField, ViewMode} from "../types/library.types";
import type {FilterType} from "@/modules/library/types/library.types.ts";

export function useLibraryView(files: PdfFile[]) {
    const [viewMode, setViewMode] = useState<ViewMode>('grid')
    const [filter, setFilter] = useState<FilterType>('all')
    const [sort, setSort] = useState<SortField>('date')
    const [search, setSearch] = useState('')

    const visibleFiles: PdfFile[] = useMemo(() => {
        let result = [...files]

        // apply search
        if (search) {
            result = result.filter(f =>
                f.fileName.toLowerCase().includes(search.toLowerCase())
            )
        }

        // apply filter
        if (filter !== 'all') {
            result = result.filter(f => f.sessionType === filter)
        }

        // apply sort
        result.sort((a, b) => {
            if (sort === 'name') return a.fileName.localeCompare(b.fileName)
            if (sort === 'size') return b.fileSize - a.fileSize
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        })

        return result
    }, [files, search, filter, sort])

    return {
        viewMode, setViewMode,
        filter, setFilter,
        sort, setSort,
        search, setSearch,
        visibleFiles,
    }
}
