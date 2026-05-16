import { HowKMPWorks } from '../components/landing/HowKMPWorks';
import { Link } from 'react-router-dom';
import { Upload, Search, BarChart3 } from 'lucide-react';

const quickLinks = [
  { to: '/upload', label: 'upload', icon: Upload, desc: 'Extract text from documents' },
  { to: '/search', label: 'search', icon: Search, desc: 'KMP pattern matching' },
  { to: '/analytics', label: 'analytics', icon: BarChart3, desc: 'Algorithm performance' },
];

export function LandingPage() {
  return (
    <div>
      <HowKMPWorks />
      <section className="px-4 pb-16 max-w-5xl mx-auto">
        <p className="text-[#6e7681] font-mono text-xs mb-4">
          <span className="text-[#3fb950]">$</span> ls ./tools
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {quickLinks.map(({ to, label, icon: Icon, desc }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-start gap-3 p-4 rounded-lg border border-[#30363d] bg-[#0d1117] hover:border-[#58a6ff]/50 hover:bg-[#161b22] transition-colors"
            >
              <Icon className="w-4 h-4 text-[#58a6ff] mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-mono text-sm text-white group-hover:text-[#58a6ff]">./{label}</span>
                <p className="font-mono text-xs text-[#6e7681] mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
