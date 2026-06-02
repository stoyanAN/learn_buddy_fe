import * as React from "react";
import {Button} from "@/components/ui/button.tsx";
import {cn} from "@/lib/utils.ts";
import {ChevronLeftIcon} from "lucide-react";
import {useCarousel} from "@/components/ui/carousel.tsx";

export default function CarouselPreviousCustom({
                                                   className,
                                                   variant = "outline",
                                                   size = "icon-sm",
                                                   ...props
                                               }: React.ComponentProps<typeof Button>) {
    const {orientation, scrollPrev, canScrollPrev} = useCarousel()

    return (
        <Button
            data-slot="carousel-previous"
            variant={variant}
            size={size}
            className={cn(
                "absolute touch-manipulation rounded-full h-10 w-10 cursor-pointer",
                orientation === "horizontal"
                    ? "top-1/2 -left-12 -translate-y-1/2"
                    : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
                className
            )}
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            {...props}
        >
            <ChevronLeftIcon onClick={(event) => {
                event.stopPropagation();
                scrollPrev();
            }}/>
            <span className="sr-only">Previous slide</span>
        </Button>
    )
}
