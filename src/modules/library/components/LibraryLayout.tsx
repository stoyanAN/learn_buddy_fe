import {LibraryHeader} from "@/modules/library/components/LibraryHeader.tsx";
import LibraryContent from "@/modules/library/components/LibraryContent.tsx";
import {useLibrary} from "@/modules/library/hooks/useLibrary.ts";
import {useLibraryView} from "@/modules/library/hooks/useLibraryView.ts";
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";
import LibraryEmpty from "@/modules/library/components/LibraryEmpty.tsx";
import {useState} from "react";
import {UploadModal} from "@/modules/library/components/UploadModal.tsx";
import {LibraryDropzone} from "@/modules/library/components/LibraryDropzone.tsx";

export default function LibraryLayout() {
    const {data: files = []} = useLibrary();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [droppedFile, setDroppedFile] = useState<File | null>(null);
    const {
        viewMode, setViewMode,
        filter, setFilter,
        search, setSearch,
        sort,
        setSort,
        visibleFiles,
    } = useLibraryView(files);
    const totalSizeBytes = files.reduce((acc, f) => acc + f.fileSize, 0);


    const handleFileOpen = (file: PdfFile) => {

    };

    const handleDelete = (file: PdfFile) => {

    };

    const onClose = () => {
        setDroppedFile(null);
        setIsDialogOpen(false);
    };

    const onDone = (file: PdfFile) => {
    };

    // const handleUploadClick = () => {
    //
    // }

    const onUploadClick = () => {
        setIsDialogOpen(true);
    };

    const handleFileDrop = (file: File) => {
        console.log(file);
        setDroppedFile(file);  // 👈 store the file
        onUploadClick();       // 👈 open the modal with file pre-loaded
    };

    return <div className="flex flex-col h-full gap-2">
        <LibraryHeader onUploadClick={onUploadClick} viewMode={viewMode} search={search}
                       onViewModeChange={setViewMode}
                       onSearchChange={setSearch} totalFiles={files.length} totalSizeBytes={totalSizeBytes}/>
        <LibraryDropzone onFileDrop={handleFileDrop}>{visibleFiles.length > 0 ?
            <LibraryContent onOpen={handleFileOpen} onDelete={handleDelete} sort={sort} onSortChange={setSort}
                            files={files}
                            filter={filter} visibleFiles={visibleFiles} viewMode={viewMode}
                            onFilterChange={setFilter}
                            onUploadClick={onUploadClick}/>
            : <LibraryEmpty onUploadClick={onUploadClick}/>}</LibraryDropzone>

        {isDialogOpen &&
            <UploadModal open={isDialogOpen} existingFiles={files} initialFile={droppedFile} onClose={onClose}
                         onDone={onDone}/>}
    </div>;
}
