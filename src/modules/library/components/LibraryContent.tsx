// LibraryContent.tsx
import LibraryFilters from "./LibraryFilters";
import {LibraryGrid} from "@/modules/library/components/LibraryGrid.tsx";
import {LibraryList} from "@/modules/library/components/LibraryList.tsx";
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import type {FilterType, SortField, ViewMode} from "@/modules/library/types/library.types.ts";
import {LibraryStats} from "@/modules/library/components/LibraryStats.tsx";

interface LibraryContentProps {
    // data
    files: PdfFile[]
    visibleFiles: PdfFile[]

    // view state
    viewMode: ViewMode

    // filter + sort
    filter: FilterType
    onFilterChange: (filter: FilterType) => void
    sort: SortField
    onSortChange: (sort: SortField) => void

    // actions
    onUploadClick: () => void
    onOpen: (file: PdfFile) => void
    onDelete: (file: PdfFile) => void
}

export default function LibraryContent({
                                           files,
                                           visibleFiles,
                                           viewMode,
                                           filter,
                                           onFilterChange,
                                           sort,
                                           onSortChange,
                                           onOpen,
                                           onDelete
                                       }: LibraryContentProps) {

    return (
        <><LibraryStats files={files}/>
            <LibraryFilters sort={sort} onSortChange={onSortChange} filteredCount={visibleFiles.length}
                            totalCount={files.length} filter={filter}
                            onFilterChange={onFilterChange}/>
            {viewMode === 'grid'
                ? <LibraryGrid files={visibleFiles} onOpen={onOpen} onDelete={onDelete}/>
                : <LibraryList files={visibleFiles} onOpen={onOpen} onDelete={onDelete}/>
            }
        </>
    )
}
