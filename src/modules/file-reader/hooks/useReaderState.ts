// modules/reader/hooks/useReaderState.ts
import {useState} from 'react';
import type {FitMode, LayoutMode, SidebarTab} from "@/modules/file-reader/types/file-reader.types.ts";
import {ZOOM_CONFIG} from "@/modules/file-reader/constants/file-reader.const.ts";

export function useReaderState() {
    const [numPages, setNumPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [zoom, setZoom] = useState(100);
    const [fit, setFit] = useState<FitMode>('page');
    const [layout, setLayout] = useState<LayoutMode>('single');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [sidebarTab, setSidebarTab] = useState<SidebarTab>('thumbnails');

    // 👈 what constraints should zoomIn and zoomOut have?
    const zoomIn = () => {
        const newZoomInValue = zoom + ZOOM_CONFIG.STEP;

        if (newZoomInValue > ZOOM_CONFIG.MAX_VALUE) {
            return;
        }

        setZoom(Math.round(newZoomInValue));
    };

    const zoomOut = () => {
        const newZoomInValue = zoom - ZOOM_CONFIG.STEP;

        if (newZoomInValue < ZOOM_CONFIG.MIN_VALUE) {
            return;
        }

        setZoom(Math.round(newZoomInValue));
    };

    const resetZoom = () => {
        setZoom(ZOOM_CONFIG.DEFAULT_VALUE);
    };

    return {
        numPages, setNumPages,
        currentPage, setCurrentPage,
        zoom, zoomIn, zoomOut, resetZoom,
        fit, setFit,
        layout, setLayout,
        sidebarOpen, setSidebarOpen,
        sidebarTab, setSidebarTab,
    };
}
