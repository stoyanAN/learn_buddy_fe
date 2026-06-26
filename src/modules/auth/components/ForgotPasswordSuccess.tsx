import {Mail} from "lucide-react";
import {Link} from "react-router";
import {AUTH_NAVIGATION_PATHS} from "@/pages/auth/paths.ts";
import {useForgotPassword} from "@/modules/auth/hooks/useForgotPassword.ts";
import {Button} from "@/components/ui/button.tsx";
import {useEffect} from "react";
import {formatSecondsToMinutesTimer} from "@/shared/utils.ts";
import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {RESET_PASSWORD_EMAIL_TIMER_IN_SECONDS} from "@/modules/auth/constants/common.const.ts";

interface ResendPasswordResetEmailProps {
    email: string;
}

export default function ForgotPasswordSuccess({email}: ResendPasswordResetEmailProps) {
    const setTimerSeconds = useAuthStore((store) => store.setResendEmailTimer);
    const timerSeconds = useAuthStore((store) => store.resendEmailTimer);
    const forgotPasswordHook = useForgotPassword();
    const handleReSendPasswordResetEmail = () => {
        setTimerSeconds(RESET_PASSWORD_EMAIL_TIMER_IN_SECONDS);
        return forgotPasswordHook.mutate({email});
    }

    useEffect(() => {
        if (timerSeconds <= 0) {
            return
        }

        const timer = setTimeout(() => {
            setTimerSeconds(timerSeconds - 1)
        }, 1000)

        return () => {
            return clearTimeout(timer);
        }
    }, [timerSeconds, setTimerSeconds])

    return <div className="text-center p-5">
        <div
            className="w-14 h-14 rounded-full bg-accent-dim border-border flex items-center justify-center mx-auto mb-5">
            <Mail className="w-6 h-6 stroke-accent-bright"/>
        </div>
        <h2 className="text-xl font-bold text-text-heading tracking-tight mb-2">Check your inbox</h2>
        <p className="text-sm text-text-secondary leading-relaxed">We sent a password reset link to</p>
        <div
            className="inline-flex items-center  bg-accent-dim border border-border text-text-accent text-xs font-medium px-4 py-1.5 rounded-full font-mono my-3">
            {email}
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">
            The link expires in <strong
            className="text-text-primary">{formatSecondsToMinutesTimer(timerSeconds)} minutes</strong>. <br/> Check your
            spam
            folder if you don't see it.
        </p>

        <section className="mt-10">
            <Button variant="outline"
                    className="text-accent-bright hover:text-text-accent font-medium rounded-lg w-full border-accent-dim hover:border-border hover:bg-raised"
                    onClick={handleReSendPasswordResetEmail}>
                Resend email
            </Button>
            <Button variant="outline"
                    className="w-full mt-5 rounded-sm border-border/20 text-text-secondary hover:text-text-primary hover:bg-accent/15">
                <Link to={{pathname: `../${AUTH_NAVIGATION_PATHS.SIGN_IN}`}} className="w-full">← Back to sign in</Link>
            </Button>
        </section>
    </div>
}
