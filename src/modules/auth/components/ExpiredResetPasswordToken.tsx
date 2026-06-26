import {Button} from "@/components/ui/button.tsx";
import {Link} from "react-router";
import {ShieldX} from "lucide-react";
import {AUTH_NAVIGATION_PATHS} from "@/pages/auth/paths.ts";

export default function ExpiredResetPasswordToken() {
    return <div className="flex items-center justify-center p-10 bg-base">
        <div className="w-full max-w-sm text-center">
            <div
                className="w-16 h-16 rounded-full bg-danger-subtle border border-danger/30 flex items-center justify-center mx-auto mb-5">
                <ShieldX className="w-7 h-7 text-danger-text"/>
            </div>

            <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-danger/30 bg-danger-subtle text-[10.5px] font-medium tracking-widest uppercase text-danger-text mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-danger"/>
                Invalid link
            </div>

            <h2 className="text-xl font-bold text-heading tracking-tight mb-2">
                This link is no longer valid
            </h2>

            <p className="text-sm text-secondary leading-relaxed mb-6">
                The reset link has expired or was already used. <br/> Links are single-use and valid for{' '}
                <strong className="text-primary">15 minutes</strong>.
            </p>

            <Button className="w-full">
                <Link to={`../${AUTH_NAVIGATION_PATHS.FORGOT_PASSWORD}`}>Request a new link</Link>
            </Button>

            <Link to={`../${AUTH_NAVIGATION_PATHS.SIGN_IN}`}
                  className="block text-sm text-accent-bright hover:text-accent-glow mt-3">
                ← Back to sign in
            </Link>
        </div>
    </div>
}
