import type { ReactNode } from 'react';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#010409] text-[#c9d1d9] scanlines">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_#0d1117_0%,_#010409_70%)]" />
      <Navbar />
      <main className="relative pt-14">{children}</main>
    </div>
  );
}
