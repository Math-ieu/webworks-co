export default function WhatsAppFloatingButton() {
  return (
    <aside aria-label="Contact instantané" className="fixed bottom-6 right-6 z-50 print:hidden">
      <a
        href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
        target="_blank"
        rel="nofollow noopener noreferrer"
        aria-label="Contacter Webworks sur WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-2xl shadow-[#25D366]/40 hover:shadow-[#25D366]/70 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
      >
        {/* Soft pulse glow behind */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping opacity-75 group-hover:opacity-100 duration-1000 -z-10" />

        {/* WhatsApp Icon */}
        <i className="fab fa-whatsapp text-2xl md:text-3xl text-white transition-transform group-hover:rotate-6" aria-hidden="true" />

        {/* Tooltip on desktop hover */}
        <span className="absolute right-full mr-3.5 px-3.5 py-1.5 rounded-xl bg-foreground text-background text-xs font-black uppercase tracking-wider whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-xl border border-white/10 hidden sm:inline-block">
          Discuter sur WhatsApp
        </span>
      </a>
    </aside>
  );
}
