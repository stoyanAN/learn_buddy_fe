// modules/library/components/LibraryStats.tsx
import {formatBytes} from '@/shared/utils/file.utils'
import {useMemo} from "react";
import type {PdfFile} from "@/modules/library/interfaces/pdf-file.interface.ts";

interface LibraryStatsProps {
    files: PdfFile[]
}

interface StatCardProps {
    label: string
    value: string | number
    sub: string
}

function StatCard({label, value, sub}: StatCardProps) {
    return (
        <div className="bg-surface border border-border/20 rounded-xl px-4 py-3.5">
            <p className="text-[10.5px] font-medium tracking-widest uppercase text-muted mb-1.5">
                {label}
            </p>
            <p className="text-[22px] font-bold text-heading font-mono tracking-tight leading-none mb-1">
                {value}
            </p>
            <p className="text-[11px] text-muted">{sub}</p>
        </div>
    )
}

const now = Date.now();

export function LibraryStats({files}: LibraryStatsProps) {
    const stats = useMemo(() => {
        return files.reduce((acc, f) => {
            acc.totalSize += f.fileSize
            if (f.sessionType === 'store') acc.storeCount++
            if (f.sessionType === 'read-only') acc.readOnlyCount++
            if (now - new Date(f.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000) acc.recentCount++
            return acc
        }, {totalSize: 0, storeCount: 0, readOnlyCount: 0, recentCount: 0})
    }, [files])
    const {
        totalSize,
        storeCount,
        readOnlyCount,
        recentCount
    } = stats;

    return (
        <div className="grid grid-cols-4 gap-3 mb-5">
            <StatCard
                label="Total files"
                value={files.length}
                sub={`${recentCount} added this week`}
            />
            <StatCard
                label="Storage used"
                value={formatBytes(totalSize)}
                sub="of 500MB limit"
            />
            <StatCard
                label="Store & Learn"
                value={storeCount}
                sub="AI features enabled"
            />
            <StatCard
                label="Read only"
                value={readOnlyCount}
                sub="Private sessions"
            />
        </div>
    )
}
