import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className = '', hover = true, glow = false, onClick }: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={`
        relative backdrop-blur-xl rounded-2xl
        bg-white/5 dark:bg-white/[0.03]
        border border-white/10 dark:border-white/[0.06]
        shadow-lg shadow-black/5
        ${hover ? 'hover:border-white/20 dark:hover:border-white/15 hover:shadow-xl hover:shadow-black/10' : ''}
        ${glow ? 'hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        transition-all duration-300
        ${className}
      `}
      whileHover={hover ? { y: -2, scale: 1.01 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
