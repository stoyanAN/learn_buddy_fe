import * as React from "react";
import {Button} from "@/components/ui/button.tsx";
import {cn} from "@/lib/utils.ts";
import {ChevronRightIcon} from "lucide-react";
import {useCarousel} from "@/components/ui/carousel.tsx";

export default function CarouselNextCustom({
                                               className,
                                               variant = "outline",
                                               size = "icon-sm",
                                               ...props
                                           }: React.ComponentProps<typeof Button>) {
    const {orientation, scrollNext, canScrollNext} = useCarousel()

    return (
        <Button
            data-slot="carousel-next"
            variant={variant}
            size={size}
            className={cn(
                "absolute touch-manipulation rounded-full h-10 w-10 cursor-pointer",
                orientation === "horizontal"
                    ? "top-1/2 -right-12 -translate-y-1/2"
                    : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
                className
            )}
            disabled={!canScrollNext}
            onClick={scrollNext}
            {...props}
        >
            <ChevronRightIcon onClick={(event) => {
                event.stopPropagation();
                scrollNext();
            }}/>
            <span className="sr-only">Next slide</span>
        </Button>
    )
}
