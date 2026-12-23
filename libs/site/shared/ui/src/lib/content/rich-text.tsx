import { cn } from '../primitives/cn';

const PROSE =
  'text-sm leading-relaxed text-foreground/85 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-foreground [&_h2:first-child]:mt-0 [&_h3]:mt-4 [&_h3]:mb-1.5 [&_h3]:font-semibold [&_h3]:text-foreground [&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_li]:ml-5 [&_li]:mb-1 [&_ol]:mb-3 [&_ol]:list-decimal [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:mb-3 [&_ul]:list-disc';

/** Admin-written text of the catalog (category, model); the backend sanitizes it on save, so it is rendered as is. */
export function RichText({
  className,
  html,
  id,
}: {
  className?: string;
  html: string;
  id?: string;
}) {
  return (
    <div className={cn(PROSE, className)} dangerouslySetInnerHTML={{ __html: html }} id={id} />
  );
}
