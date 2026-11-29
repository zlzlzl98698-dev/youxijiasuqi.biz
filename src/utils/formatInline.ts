/**
 * Safely renders minimal inline Markdown (**bold** and `inline code`) inside trusted static copy.
 * Escapes all HTML entities first to guarantee zero XSS or malformed markup.
 */
export function formatInline(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  return escaped
    .replace(
      /\[([^\]]+)\]\((\/[a-zA-Z0-9/_#-]+)\)/g,
      '<a href="$2" class="text-sky-400 hover:text-sky-300 underline decoration-sky-500/40 underline-offset-2">$1</a>'
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-100 font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-sky-300">$1</code>');
}
