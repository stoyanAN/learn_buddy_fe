// modules/library/components/upload/UploadStepSessionChoice.tsx
import {Upload} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {UploadFileRow} from './UploadFileRow'
import type {SessionType} from '@/modules/library/types/library.types'

interface UploadStepSessionChoiceProps {
    file: File
    sessionType: SessionType
    onSessionTypeChange: (type: SessionType) => void
    onConfirm: () => void
    onBack: () => void
}

const STORE_FEATURES = [
    {label: 'Saved to library', positive: true},
    {label: 'AI questions', positive: true},
    {label: 'Future sessions', positive: true},
]

const READ_FEATURES = [
    {label: 'No library save', positive: false},
    {label: 'No AI questions', positive: false},
    {label: '100% private', positive: true},
]

function FeatureItem({label, positive}: { label: string; positive: boolean }) {
    return (
        <div className="flex items-center gap-1.5 text-[11px] text-secondary">
            <svg
                className={`w-2.5 h-2.5 fill-none flex-shrink-0 ${positive ? 'stroke-success' : 'stroke-danger/60'}`}
                strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"
            >
                {positive
                    ? <polyline points="20 6 9 17 4 12"/>
                    : <>
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </>
                }
            </svg>
            {label}
        </div>
    )
}

function SessionCard({
                         type,
                         selected,
                         onSelect,
                     }: {
    type: SessionType
    selected: boolean
    onSelect: () => void
}) {
    const isStore = type === 'store'

    return (
        <div
            onClick={onSelect}
            className={`relative border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                selected
                    ? 'border-border/60 bg-accent/8'
                    : 'border-border/20 hover:border-border/40 hover:bg-accent/[4%]'
            }`}
        >
            {selected && (
                <div
                    className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 stroke-white fill-none" strokeWidth={3} strokeLinecap="round"
                         strokeLinejoin="round" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                </div>
            )}

            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 ${
                isStore ? 'bg-accent/15 border border-border/30' : 'bg-success-subtle border border-success/25'
            }`}>
                {isStore
                    ? <Upload className="w-3.5 h-3.5 text-accent-bright" strokeWidth={1.8}/>
                    : <svg className="w-3.5 h-3.5 stroke-success fill-none" strokeWidth={1.8} strokeLinecap="round"
                           strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                }
            </div>

            <p className="text-[13px] font-semibold text-primary mb-1">
                {isStore ? 'Store & Learn' : 'Read only'}
            </p>
            <p className="text-[11.5px] text-muted leading-snug mb-2.5">
                {isStore ? 'Save to library and unlock AI features' : 'Private — file never leaves your device'}
            </p>

            <div className="flex flex-col gap-1">
                {(isStore ? STORE_FEATURES : READ_FEATURES).map(f => (
                    <FeatureItem key={f.label} {...f} />
                ))}
            </div>
        </div>
    )
}

export function UploadStepSessionChoice({
                                            file,
                                            sessionType,
                                            onSessionTypeChange,
                                            onConfirm,
                                            onBack,
                                        }: UploadStepSessionChoiceProps) {
    return (
        <>
            <UploadFileRow file={file}/>

            <p className="text-[12px] font-medium text-secondary tracking-wide mb-3">
                Choose how you want to study this file
            </p>

            <div className="grid grid-cols-2 gap-2.5 mb-4">
                <SessionCard
                    type="store"
                    selected={sessionType === 'store'}
                    onSelect={() => onSessionTypeChange('store')}
                />
                <SessionCard
                    type="read-only"
                    selected={sessionType === 'read-only'}
                    onSelect={() => onSessionTypeChange('read-only')}
                />
            </div>

            <div className="flex flex-col gap-2">
                <Button
                    className="w-full bg-accent hover:bg-accent-bright text-white"
                    onClick={onConfirm}
                >
                    Continue →
                </Button>
                <Button
                    variant="outline"
                    className="w-full border-border/20 text-secondary"
                    onClick={onBack}
                >
                    ← Back
                </Button>
            </div>
        </>
    )
}
