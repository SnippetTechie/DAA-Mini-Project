interface PageHeaderProps {
  command: string;
  title: string;
  description: string;
}

export function PageHeader({ command, title, description }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <p className="font-mono text-xs text-[#6e7681] mb-2">
        <span className="text-[#3fb950]">$</span> {command}
      </p>
      <h1 className="text-2xl font-bold text-white font-mono">{title}</h1>
      <p className="text-[#8b949e] font-mono text-sm mt-1">{description}</p>
    </header>
  );
}
