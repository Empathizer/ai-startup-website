import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders blog post Markdown. Raw HTML in the text is ignored (react-markdown's default),
 * and unsafe link schemes such as javascript: are stripped, so a post can't inject scripts.
 */
const components: Components = {
  h1: ({ children }) => <h2 className="mt-12 text-3xl font-semibold tracking-tight text-navy">{children}</h2>,
  h2: ({ children }) => <h2 className="mt-12 text-3xl font-semibold tracking-tight text-navy">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-9 text-2xl font-semibold tracking-tight text-navy">{children}</h3>,
  h4: ({ children }) => <h4 className="mt-8 text-xl font-semibold text-navy">{children}</h4>,
  p: ({ children }) => <p className="mt-5 text-lg leading-relaxed text-navy/80">{children}</p>,
  ul: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-navy/80 marker:text-orange">{children}</ul>,
  ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-navy/80 marker:font-semibold marker:text-blue">{children}</ol>,
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a href={href} className="font-medium text-blue underline underline-offset-4 hover:text-navy" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  strong: ({ children }) => <strong className="font-semibold text-navy">{children}</strong>,
  blockquote: ({ children }) => <blockquote className="mt-6 border-l-4 border-orange pl-5 italic text-navy/75 [&>p]:mt-0">{children}</blockquote>,
  code: ({ children, className }) =>
    className ? <code className={className}>{children}</code> : <code className="rounded bg-blue/10 px-1.5 py-0.5 font-mono text-[0.9em] text-navy">{children}</code>,
  pre: ({ children }) => <pre className="mt-6 overflow-x-auto rounded-xl bg-navy p-5 font-mono text-sm leading-relaxed text-white">{children}</pre>,
  hr: () => <hr className="my-10 border-border" />,
  // eslint-disable-next-line @next/next/no-img-element -- images can come from any host the author links
  img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="mt-6 w-full rounded-2xl border border-border" />,
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="bg-navy px-4 py-3 font-semibold text-white">{children}</th>,
  td: ({ children }) => <td className="border-t border-border px-4 py-3 text-navy/80">{children}</td>,
};

export default function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
