import { IconBrandInstagram, IconBrandLinkedin, IconBrandX, IconMail } from "@tabler/icons-react";
import { SOCIAL_LINKS } from "../config/constants";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/20 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

          {/* Logo/Brand (4 cols) */}
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-4">
              <img
                src="/favicon.png"
                alt="Nakshatra"
                className="h-10 w-auto transition-all duration-500 hover:brightness-125"
              />
              <h2 className="text-2xl font-audiowide text-white uppercase tracking-tighter">Nakshatra</h2>
            </div>
            <p className="text-white/60 font-rajdhani text-lg tracking-[0.2em] max-w-sm leading-tight">
              Official Astronomy and Mathematics Society of NSUT. Advancing human curiosity through the lens of science.
            </p>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3">
            <h4 className="font-orbitron text-[10px] tracking-[0.5em] text-white/40 uppercase mb-8">Navigation</h4>
            <ul className="space-y-4 font-orbitron text-[11px] tracking-[0.3em] uppercase">
              <li><a href="#about" className="text-white/80 hover:text-blue-400 transition-colors underline-offset-8 hover:underline">About</a></li>
              <li><a href="#events" className="text-white/80 hover:text-blue-400 transition-colors underline-offset-8 hover:underline">Operations</a></li>
              <li><a href="#team" className="text-white/80 hover:text-blue-400 transition-colors underline-offset-8 hover:underline">Personnel</a></li>
              <li><a href="#faq" className="text-white/80 hover:text-blue-400 transition-colors underline-offset-8 hover:underline">Archive</a></li>
            </ul>
          </div>

          {/* Social (4 cols) */}
          <div className="md:col-span-4 md:text-right">
            <h4 className="font-orbitron text-[10px] tracking-[0.5em] text-white/40 uppercase mb-8">Social Frequency</h4>
            <div className="flex gap-4 md:justify-end">
              {[
                { icon: <IconBrandInstagram />, url: SOCIAL_LINKS.INSTAGRAM },
                { icon: <IconBrandLinkedin />, url: SOCIAL_LINKS.LINKEDIN },
                { icon: <IconBrandX />, url: SOCIAL_LINKS.TWITTER },
                { icon: <IconMail />, url: SOCIAL_LINKS.EMAIL }
              ].map((social, i) => (
                <a key={i} href={social.url} target="_blank" rel="noreferrer" className="p-3 border border-white/20 text-white hover:text-blue-400 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Bottom Bar */}
        <div className="pt-12 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-1">
            <p className="font-orbitron text-[9px] tracking-[0.5em] text-white/40 uppercase">
              © {new Date().getFullYear()} NAKSHATRA NSUT // SYSTEM VERSION 2.0.4
            </p>
            <p className="font-orbitron text-[9px] tracking-[0.5em] text-white/30 uppercase">
              COORDINATES: 28.6091° N, 77.0351° E
            </p>
          </div>

          <div className="h-px flex-1 bg-white/20 mx-8 hidden md:block" />

          <p className="font-orbitron text-[9px] tracking-[0.5em] text-white/60 uppercase">
            Built by <span className="text-blue-400 font-bold">Nakshatra Tech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}