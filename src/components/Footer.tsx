import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock3, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandIcon from '@/components/BrandIcon';
import content from '@/data/content';

export default function Footer() {
  const [time, setTime] = useState(() => new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="relative isolate mt-24 w-full overflow-hidden border-t border-[#e8e4de] text-white dark:border-[#2e2a24]">
      <div className="absolute inset-0 -z-10">
        <img
          src="/pictures/image.png"
          alt="Illustrated Himalayan valley with monasteries, a river, and wildlife"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071923]/80 via-[#071923]/85 to-[#071923]/95" />
      </div>

      <div className="relative mx-auto max-w-[960px] px-6 pb-8 pt-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <div className="font-serif text-[20px] text-white">{content.name}</div>
            <p className="mt-2 max-w-[250px] text-[13px] leading-6 text-white/75">
              Backend engineer building reliable systems and practical tools.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#9ac4a5]/40 bg-[#17231a]/75 px-3 py-1.5 text-[12px] font-medium text-[#c4e2ca]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8fca9d]" aria-hidden />
              Open to opportunities
            </div>
          </div>

          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white/60">Explore</div>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-white/80">
              {[
                ['Projects', '/projects'],
                ['Writings', '/blogs'],
                ['Work', '/experience'],
                ['Resume', '/resume'],
                ['Anime', '/anime'],
                ['Books', '/books'],
                ['Manga', '/manga'],
              ].map(([label, href]) => (
                <Link key={href} to={href} className="transition-colors hover:text-[#f3c875]">{label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white/60">Connect</div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-2 text-[13px] text-white/80">
              {content.socials.map((social) => (
                <a key={social.label} href={social.href} target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'} className="flex items-center gap-2 transition-colors hover:text-[#f3c875]">
                  {social.icon === 'mail' ? <Mail size={14} /> : <BrandIcon name={social.icon} size={14} />}
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-5 text-[11.5px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© 2026 {content.name}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> IST (UTC+5:30) {time}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={content.links.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[#f3c875]">Source on GitHub <ArrowUpRight size={13} /></a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="transition-colors hover:text-[#f3c875]">Back to top</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
