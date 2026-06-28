import { Send, Play, Code2, Globe } from 'lucide-react';

const SOCIAL_LINKS = [
  { icon: Send, href: '#', label: 'Telegram' },
  { icon: Play, href: '#', label: 'YouTube' },
  { icon: Code2, href: '#', label: 'GitHub' },
  { icon: Globe, href: '#', label: 'Behance' },
];

const TOOL_LOGOS = [
  { src: 'https://img.icons8.com/color/48/davinci-resolve.png', name: 'DaVinci Resolve' },
  { src: 'https://img.icons8.com/color/48/figma--v1.png', name: 'Figma' },
  { src: 'https://img.icons8.com/color/48/visual-studio-code-2019.png', name: 'VS Code' },
  { src: 'https://cdn.simpleicons.org/framer/666666', name: 'Framer' },
  { src: 'https://img.icons8.com/color/48/adobe-premiere-pro--v1.png', name: 'Premiere Pro' },
  { src: 'https://img.icons8.com/color/48/blender-3d.png', name: 'Blender' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#262626]/50 mt-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        {/* Tool badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {TOOL_LOGOS.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1A1A1A]/50 border border-[#262626] hover:border-[#262626]/80 transition-colors"
            >
              <img
                src={tool.src}
                alt={tool.name}
                className="w-4 h-4"
                loading="lazy"
              />
              <span className="text-[10px] text-[#A3A3A3]/60 tracking-wide">{tool.name}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-xs text-[#A3A3A3]/60 tracking-wide text-center sm:text-left">
            © 2026 NEXUS STUDIO. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="text-[#A3A3A3]/40 hover:text-white transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
