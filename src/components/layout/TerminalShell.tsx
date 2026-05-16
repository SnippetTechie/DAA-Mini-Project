import type { ReactNode } from 'react';

interface TerminalShellProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export function TerminalShell({ children, title = 'kmp@mini-project', className = '' }: TerminalShellProps) {
  return (
    <div className={`terminal-shell rounded-xl border border-[#1e293b] bg-[#0d1117] shadow-2xl shadow-black/50 overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-[#21262d]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[#8b949e]">{title}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
