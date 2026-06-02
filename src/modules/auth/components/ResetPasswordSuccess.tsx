import {ShieldCheck} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from "react-router";
import {MAIN_PATHS} from "@/shared/constants/main-paths.const.ts";

export default function ResetPasswordSuccess() {
    const navigate = useNavigate();

    return <div className='flex'>
        <div className="flex items-center justify-center p-10 bg-base">
            <div className="w-full max-w-sm text-center">

                {/* Icon */}
                <div
                    className="w-16 h-16 rounded-full bg-accent/15 border border-border/30 flex items-center justify-center mx-auto mb-5">
                    <ShieldCheck className="w-7 h-7 text-accent-bright"/>
                </div>

                {/* Status tag */}
                <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border/30 bg-accent/10 text-[10.5px] font-medium tracking-widest uppercase text-accent-glow mb-4">
                <span
                    className="w-1.5 h-1.5 rounded-full bg-accent-bright animate-[pulse-dot_2s_ease-in-out_infinite]"/>
                    Password updated
                </div>

                <h2 className="text-xl font-bold text-heading tracking-tight mb-2">
                    You're all set!
                </h2>

                <p className="text-sm text-secondary leading-relaxed mb-6">
                    Your password has been changed successfully. <br/>You're now signed in and ready to continue
                    learning.
                </p>

                <Button
                    className="w-full mt-5 rounded-sm border-border/20 text-text-secondary hover:text-text-primary hover:bg-accent/15 cursor-pointer"
                    onClick={() => navigate(`/${MAIN_PATHS.DASHBOARD}`)}>
                    Go to dashboard →
                </Button>
            </div>
        </div>
    </div>
}
