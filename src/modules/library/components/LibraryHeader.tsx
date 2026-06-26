// modules/library/components/LibraryHeader.tsx
import {LayoutGrid, List, Search, Upload} from 'lucide-react'
import {Input} from '@/components/ui/input'
import {Button} from '@/components/ui/button'
import {ToggleGroup, ToggleGroupItem} from '@/components/ui/toggle-group'
import {formatBytes} from '@/shared/utils/file.utils'
import type {ViewMode} from '@/modules/library/types/library.types'

interface LibraryHeaderProps {
    totalFiles: number
    totalSizeBytes: number
    viewMode: ViewMode
    onViewModeChange: (mode: ViewMode) => void
    search: string
    onSearchChange: (value: string) => void
    onUploadClick: () => void
}

export function LibraryHeader({
                                  totalFiles,
                                  totalSizeBytes,
                                  viewMode,
                                  onViewModeChange,
                                  search,
                                  onSearchChange,
                                  onUploadClick,
                              }: LibraryHeaderProps) {
    return (
        <div className="flex items-center justify-between px-7 py-4 border-b border-border/20 flex-shrink-0">

            {/* Left — title + subtitle */}
            <div>
                <h1 className="text-lg font-semibold text-heading tracking-tight">
                    My Files
                </h1>
                <p className="text-[13px] font-sans text-text-muted mt-0.5">
                    {totalFiles} {totalFiles === 1 ? 'file' : 'files'} · {formatBytes(totalSizeBytes)} used
                </p>
            </div>

            {/* Right — search + view toggle + upload */}
            <div className="flex items-center gap-2.5">

                {/* Search */}
                <div className="relative flex items-center">
                    <Search
                        className="absolute left-2.5 w-3.5 h-3.5 text-text-muted pointer-events-none"
                        strokeWidth={1.8}
                    />
                    <Input
                        value={search}
                        onChange={e => onSearchChange(e.target.value)}
                        placeholder="Search files..."
                        className="pl-8 w-52 bg-raised border-border/20 text-primary placeholder:text-muted text-[13px] h-8 focus-visible:border-border/50 focus-visible:ring-0  rounded-lg"
                    />
                </div>

                {/* View toggle */}
                <ToggleGroup
                    type="single"
                    value={viewMode}
                    onValueChange={v => v && onViewModeChange(v as ViewMode)}
                    className="bg-surface border border-border/20 rounded-lg"
                    size='sm'
                >
                    <ToggleGroupItem
                        value="grid"
                        title="Grid view"
                        className="data-[state=on]:bg-accent/15 data-[state=on]:text-text-accent-glow text-text-muted hover:text-text-secondary rounded-sm cursor-pointer"
                    >
                        <LayoutGrid className="w-1 h-1" strokeWidth={1.8}/>
                    </ToggleGroupItem>
                    <ToggleGroupItem
                        value="list"
                        title="List view"
                        className="data-[state=on]:bg-accent/15 data-[state=on]:text-text-accent-glow text-text-muted hover:text-text-secondary rounded-sm cursor-pointer"
                    >
                        <List className="w-1 h-1" strokeWidth={1.8}/>
                    </ToggleGroupItem>
                </ToggleGroup>

                {/* Upload button */}
                <Button
                    onClick={onUploadClick}
                    className="h-8 px-3.5 text-[13px] gap-1.5 bg-accent hover:bg-accent-bright text-white"
                >
                    <Upload className="w-3.5 h-3.5" strokeWidth={2}/>
                    Upload PDF
                </Button>

            </div>
        </div>
    )
}
