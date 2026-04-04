interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language = "typescript", title }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 my-4">
      {title && (
        <div className="bg-gray-100 px-4 py-2 text-sm text-gray-600 border-b border-gray-200">
          {title}
        </div>
      )}
      <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto">
        <code className={`language-${language} text-sm`}>{code}</code>
      </pre>
    </div>
  );
}

interface CalloutProps {
  type?: "info" | "warning" | "danger";
  children: React.ReactNode;
}

export function Callout({ type = "info", children }: CalloutProps) {
  const colors = {
    info: "bg-blue-50 border-blue-200 text-blue-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    danger: "bg-red-50 border-red-200 text-red-800",
  };

  const icons = {
    info: "💡",
    warning: "⚠️",
    danger: "❌",
  };

  return (
    <div className={`border rounded-lg p-4 my-4 ${colors[type]}`}>
      <div className="flex items-start gap-3">
        <span className="text-xl">{icons[type]}</span>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
