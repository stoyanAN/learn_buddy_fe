// modules/library/components/LibraryFilters.tsx
import {ArrowUpDown} from 'lucide-react'
import type {FilterType, SortField} from '@/modules/library/types/library.types'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";

interface LibraryFiltersProps {
    filter: FilterType
    onFilterChange: (filter: FilterType) => void
    sort: SortField
    onSortChange: (sort: SortField) => void
    totalCount: number
    filteredCount: number
}

const FILTERS: { label: string; value: FilterType }[] = [
    {label: 'All files', value: 'all'},
    {label: 'Store & Learn', value: 'store'},
    {label: 'Read only', value: 'read-only'},
]

const SORTS: { label: string; value: SortField }[] = [
    {label: 'Date added', value: 'date'},
    {label: 'Name', value: 'name'},
    {label: 'Size', value: 'size'},
]

export default function LibraryFilters({
                                           filter,
                                           onFilterChange,
                                           sort,
                                           onSortChange,
                                           totalCount,
                                           filteredCount,
                                       }: LibraryFiltersProps) {
    return (
        <div className="flex items-center justify-between mb-4">

            {/* Filter tabs */}
            <div className="flex items-center gap-1">
                <Tabs value={filter} onValueChange={v => onFilterChange(v as FilterType)}>
                    <TabsList className="bg-surface border border-border/20">
                        {FILTERS.map(({label, value}) => (
                            <TabsTrigger
                                key={value}
                                value={value}
                                className="text-[12.5px] data-[state=active]:bg-accent/15 data-[state=active]:text-accent-glow"
                            >
                                {label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                {/* Filtered count hint */}
                {filter !== 'all' && filteredCount !== totalCount && (
                    <span className="text-[11px] text-muted font-mono ml-2">
            {filteredCount} of {totalCount}
          </span>
                )}
            </div>

            {/* Sort dropdown */}
            <div className="relative group">
                <button
                    className="flex items-center gap-1.5 text-[12px] text-muted border border-border/20 px-2.5 py-1.5 rounded-lg font-sans transition-all duration-150 hover:text-secondary hover:border-border/50 bg-transparent">
                    <ArrowUpDown className="w-3 h-3" strokeWidth={2}/>
                    {SORTS.find(s => s.value === sort)?.label}
                </button>

                {/* Dropdown */}
                <div
                    className="absolute right-0 top-full mt-1.5 bg-surface border border-border/20 rounded-xl overflow-hidden z-10 min-w-[130px] shadow-lg opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="text-muted border-border/20 gap-1.5 text-xs">
                                <ArrowUpDown className="w-3 h-3" strokeWidth={2}/>
                                {SORTS.find(s => s.value === sort)?.label}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-surface border-border/20">
                            {SORTS.map(({label, value}) => (
                                <DropdownMenuItem
                                    key={value}
                                    onClick={() => onSortChange(value)}
                                    className={sort === value ? 'text-accent-glow bg-accent/10' : 'text-secondary'}
                                >
                                    {label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

        </div>
    )
}
