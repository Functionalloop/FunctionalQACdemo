/**
 * Adapted from Aceternity UI "Sticky Scroll Reveal" (ui.aceternity.com/components/sticky-scroll-reveal):
 * driven by the page scroll instead of an inner scroll box, without the gradient backgrounds,
 * and with any media (a photo, a message) in the sticky panel.
 */
import { useRef, useState, type ReactNode } from "react"
import { useMotionValueEvent, useScroll } from "motion/react"
import { cn } from "@/lib/utils"

export interface StickyItem {
  key: string
  body: ReactNode
  media: ReactNode
  /** Drawn above the blend layer (text, cards on the photo). */
  overlay?: ReactNode
}

export function StickyScroll({
  items,
  header,
  className,
  mediaClassName,
  blend,
}: {
  items: StickyItem[]
  /** Rendered at the top of the text column, so the sticky media lines up with it. */
  header?: ReactNode
  className?: string
  mediaClassName?: string
  /** A fixed layer between the media and the overlays (e.g. a fade to black). It never animates. */
  blend?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const i = Math.min(items.length - 1, Math.max(0, Math.floor(latest * items.length)))
    setActive(i)
  })

  return (
    <div className={cn("relative grid grid-cols-1 gap-x-16 lg:grid-cols-2", className)}>
      <div>
        {header}
        <div ref={ref}>
        {items.map((item, i) => (
          <div
            key={item.key}
            data-active={active === i}
            className="group flex flex-col justify-center py-6 md:py-8 lg:min-h-[34vh] lg:py-3"
          >
            {item.body}
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl md:mt-8 lg:hidden">
              {item.media}
              {blend}
              {item.overlay}
            </div>
          </div>
        ))}
        </div>
      </div>
      <div className="hidden lg:block">
        <div className={cn("sticky top-[16vh] h-[68vh] overflow-hidden rounded-xl bg-ink-3", mediaClassName)}>
          {/* Photos and overlays cross-fade; the blend between them stays still. */}
          {items.map((item, i) => (
            <div
              key={item.key}
              aria-hidden={active !== i}
              className={cn("absolute inset-0 transition-opacity duration-500 ease-out", active === i ? "opacity-100" : "opacity-0")}
            >
              {item.media}
            </div>
          ))}
          {blend}
          {items.map((item, i) => (
            <div
              key={item.key}
              aria-hidden={active !== i}
              className={cn(
                "absolute inset-0 transition-opacity duration-500 ease-out",
                active === i ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {item.overlay}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
