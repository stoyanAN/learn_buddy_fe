import {useResetPassword} from "@/modules/auth/hooks/useResetPassword.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {resetPasswordSchema, type ResetPasswordSchemaType} from "@/modules/auth/schemas/reset-password.schema.ts";
import {LockIcon, ShieldCheck} from "lucide-react";
import {FieldGroup} from "@/components/ui/field.tsx";
import {FormInputField} from "@/shared/components/FormInputField.tsx";
import {Spinner} from "@/components/ui/spinner.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate, useSearchParams} from "react-router";
import {AUTH_NAVIGATION_PATHS} from "@/pages/auth/paths.ts";

export default function ResetPasswordForm() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const resetPassword = useResetPassword();
    const {register, formState: {errors, isValid}, reset, handleSubmit} = useForm<ResetPasswordSchemaType>({
        resolver: zodResolver(resetPasswordSchema), defaultValues: {
            password: '',
            confirmPassword: ''
        },
        mode: 'onTouched'
    });
    const handlePasswordReset = (data: ResetPasswordSchemaType) => {
        resetPassword.mutate({password: data.password, token: searchParams.get('token') || ''}, {
            onSuccess: () => {
                navigate(AUTH_NAVIGATION_PATHS.RESET_PASSWORD_SUCCESS);
            },
            onError: () => {
                reset()
            }
        })
    }

    return <div className="w-2/3 sm:max-w-md p-5">
        <h2 className="text-2xl font-bold text-foreground tracking-tight mb-1.5">
            Set a new password
        </h2>
        <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
            You're almost there — choose a new password for your account.
        </p>
        <div className="flex items-center gap-2 bg-surface border border-border/15 rounded-xl px-3 py-2.5 mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0"/>
            <span className="text-xs text-text-muted">
    Secure link verified
  </span>
        </div>

        <form id="reset-password-form" onSubmit={handleSubmit(handlePasswordReset)}>
            <FieldGroup>
                <FormInputField
                    id="password-field"
                    label="Password"
                    registration={register('password')}
                    error={errors.password}
                    type="password"
                    placeholder="Min. 8 characters"
                    icon={LockIcon}
                />

                <FormInputField
                    id="confirm-password-field"
                    label="Confirm Password"
                    registration={register('confirmPassword')}
                    error={errors.confirmPassword}
                    type="password"
                    placeholder="Confirm your password"
                    icon={LockIcon}
                />
            </FieldGroup>
            <Button type="submit" form="reset-password-form" aria-label="Submit"
                    className="w-full rounded-sm
                    disabled:pointer-events-auto
    bg-accent hover:bg-accent-bright active:bg-accent-dim
    text-white text-sm font-medium border-none
    disabled:cursor-not-allowed
    hover:-translate-y-px active:translate-y-0 transition-all mt-15"
                    disabled={!isValid || resetPassword.isPending}>

                {!resetPassword.isPending ? 'Reset password' : 'Resetting password... '}
                {resetPassword.isPending && <Spinner data-icon="inline-start"/>}

            </Button>
        </form>
    </div>
}
