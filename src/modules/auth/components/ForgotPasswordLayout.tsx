import ForgotPasswordForm from "@/modules/auth/components/ForgotPasswordForm.tsx";
import {useEffect, useState} from "react";
import ForgotPasswordSuccess from "@/modules/auth/components/ForgotPasswordSuccess.tsx";
import {Carousel, type CarouselApi, CarouselContent, CarouselItem} from "@/components/ui/carousel";
import ForgotPasswordInstructions from "@/modules/auth/components/ForgotPasswordInstructions.tsx";
import CarouselNextCustom from "@/shared/components/ui/CarouselNextCustom.tsx";
import CarouselPreviousCustom from "@/shared/components/ui/CarouselPreviousCustom.tsx";

export default function ForgotPasswordLayout() {
    const [submittedEmail, setSubmittedEmail] = useState("");
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!api) return

        api.on('select', () => setCurrent(api.selectedScrollSnap()))
        return () => {
            api.off('select', () => {
            })
        }
    }, [api])


    return <div className="flex justify-center w-1/3">
        <Carousel
            className="w-full"
            setApi={setApi}
            opts={{watchDrag: false}}  // 👈 why disable drag?
        >
            <CarouselContent>

                <CarouselItem className="flex justify-center">
                    <ForgotPasswordInstructions/>
                </CarouselItem>

                <CarouselItem className="flex justify-center">
                    <ForgotPasswordForm
                        setSubmittedEmail={setSubmittedEmail}
                    />
                </CarouselItem>

                <CarouselItem className="flex justify-center">
                    {submittedEmail && <ForgotPasswordSuccess
                        email={submittedEmail}
                    />}
                </CarouselItem>

            </CarouselContent>
            {current > 0 && current < 2 && <CarouselPreviousCustom size='icon'/>}
            {current < 1 && <CarouselNextCustom size='icon'/>}
        </Carousel>

    </div>
}
