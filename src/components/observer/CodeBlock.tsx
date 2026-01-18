interface CodeBlockProps {
  code: string;
  title?: string;
}

export function CodeBlock({ code, title }: CodeBlockProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-border bg-card">
      {title && (
        <div className="px-4 py-2 bg-muted/50 border-b border-border">
          <span className="font-mono text-xs text-muted-foreground">{title}</span>
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="font-mono text-sm text-foreground/90 leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}
