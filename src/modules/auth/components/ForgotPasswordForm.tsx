import {AUTH_NAVIGATION_PATHS} from "@/pages/auth/paths.ts";
import {Link} from "react-router";
import {Info, Mail} from "lucide-react";
import {useForgotPassword} from "@/modules/auth/hooks/useForgotPassword.ts";
import {useForm} from "react-hook-form";
import {forgotPasswordSchema, type ForgotPasswordSchema} from "@/modules/auth/schemas/forgot-password.schema.ts";
import {zodResolver} from "@hookform/resolvers/zod";
import {FormInputField} from "@/shared/components/FormInputField.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Spinner} from "@/components/ui/spinner.tsx";
import {Separator} from "@/components/ui/separator.tsx";
import {useCarousel} from "@/components/ui/carousel.tsx";
import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {RESET_PASSWORD_EMAIL_TIMER_IN_SECONDS} from "@/modules/auth/constants/common.const.ts";

interface ForgotPasswordFormProps {
    setSubmittedEmail: (value: string) => void;
}

export default function ForgotPasswordForm({setSubmittedEmail}: ForgotPasswordFormProps) {
    const setResendEmailTimer = useAuthStore((store) => store.setResendEmailTimer);
    const {scrollNext} = useCarousel();
    const forgotPasswordHook = useForgotPassword();
    const {register, formState: {errors, isValid}, reset, handleSubmit} = useForm<ForgotPasswordSchema>({
        resolver: zodResolver(forgotPasswordSchema), defaultValues: {
            email: '',
        },
        mode: 'onTouched'
    });
    const handleForgotPassword = (data: ForgotPasswordSchema) => {
        setSubmittedEmail(data.email);
        forgotPasswordHook.mutate(data, {
            onSuccess: () => {
                setResendEmailTimer(RESET_PASSWORD_EMAIL_TIMER_IN_SECONDS);
                scrollNext();
            },
            onError: () => {
                reset();
            }
        });
    }

    return (
        <div className="w-full flex flex-col gap-10 max-w-sm mx-10  p-5">
            <section>
                <h2 className="text-xl font-bold text-text-primary tracking-tight mb-4">Forgot your password?</h2>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                    Enter your email and we'll send a reset link.{' '}
                </p>

                <div
                    className="flex items-start gap-2 bg-accent-glow/7 border border-accent/20 rounded-xl p-3">
                    <Info className="w-3.5 h-3.5 text-text-secondary shrink-0 mt-0.5"/>
                    <span className="text-xs text-text-secondary leading-relaxed">
          The reset link expires in <strong className="text-text-primary">15 minutes</strong>. Check your spam folder if you don't see it.
        </span>
                </div>
            </section>

            <section>
                <form className="flex flex-col gap-15" id='forgot-password-form'
                      onSubmit={handleSubmit(handleForgotPassword)} autoComplete="off">
                    <FormInputField
                        id="email-field"
                        label="Email address"
                        registration={register('email')}
                        error={errors.email}
                        type="email"
                        placeholder="you@example.com"
                        icon={Mail}
                    />

                    <Button
                        type="submit"
                        form="forgot-password-form"
                        className="w-full rounded-sm
                    disabled:pointer-events-auto
    bg-accent hover:bg-accent-bright active:bg-accent-dim
    text-white text-sm font-medium border-none cursor-pointer
    disabled:cursor-not-allowed
    hover:-translate-y-px active:translate-y-0 transition-all"
                        disabled={!isValid || forgotPasswordHook.isPending}
                    >
                        {forgotPasswordHook.isPending && <Spinner/>}
                        Send reset link
                    </Button>
                </form>

                <div className="grid grid-cols-9 gap-1 items-center mt-5">
                    <Separator className="!w-auto col-span-4"/>
                    <span
                        className="text-sm text-text-muted text-center">or</span>
                    <Separator className="!w-auto col-span-4"/>
                </div>

                <Button variant="outline"
                        className="w-full mt-5 rounded-sm border-border/20 text-text-secondary hover:text-text-primary hover:bg-accent/15">
                    <Link to={{pathname: `../${AUTH_NAVIGATION_PATHS.SIGN_IN}`}} className="w-full">← Back to sign
                        in</Link>
                </Button>
            </section>
        </div>
    )
}
