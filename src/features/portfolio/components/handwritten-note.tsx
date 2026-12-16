import { cn } from "@/lib/utils"

/**
 * 宽屏左右留白区的手写批注标签（移植自上游 chanhdai.com HandwrittenNote）
 * 仅在 xl 及以上宽屏显示，避免窄屏/移动端裁剪或遮挡正文。
 */
function HandwrittenNote({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="handwritten-note"
      className={cn(
        "pointer-events-none absolute text-base/snug tracking-tight text-blue-900/80 select-none dark:text-muted-foreground",
        className
      )}
      style={{
        fontFamily: '"MuyaoPleased", "LXGW WenKai", cursive',
      }}
      {...props}
    />
  )
}

/** 默认指向左下方；可通过 rotate / -scale-x-100 / -scale-y-100 调整指向 */
function HandwrittenArrow({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      className={cn(
        "size-8 shrink-0 text-blue-900/75 dark:text-muted-foreground",
        className
      )}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M34 4c1 15-5 26-21 30" />
      <path d="m22 37-9-3 7.5-8" />
    </svg>
  )
}

export { HandwrittenArrow, HandwrittenNote }
