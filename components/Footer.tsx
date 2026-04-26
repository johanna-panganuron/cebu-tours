export default function Footer() {
  return (
    <footer className="bg-[#080f1a] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="13" stroke="#0a6e8a" strokeWidth="2" />
                <path d="M6 16 Q10 10 14 14 Q18 18 22 12" stroke="#0a6e8a" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M10 20 Q14 15 18 18" stroke="#e07b54" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
              <span className="text-white font-medium text-lg" style={{ fontFamily: "var(--font-display)" }}>
                Cebu Tours
              </span>
            </div>
            <p className="text-white/30 text-xs leading-relaxed">
              Local tours, global standards. Based in Cebu City, serving travelers since 2018.
            </p>
          </div>

          {[
            { heading: "Tours", links: ["Island Hopping", "Diving", "Hiking & Adventure", "Wildlife", "Cultural"] },
            { heading: "Destinations", links: ["Moalboal", "Oslob", "Kawasan Falls", "Malapascua", "Bantayan"] },
            { heading: "Company", links: ["About Us", "Our Guides", "Reviews", "FAQ", "Contact"] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-white text-xs font-medium tracking-widest uppercase mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/40 text-xs hover:text-white/70 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            © 2026 Cebu Tours. All rights reserved.
          </p>
        
          <p className="text-white/30 text-xs">
            {"Developed by "}
            <a href="https://johannapanganuron.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#0a6e8a] hover:text-[#e07b54] transition-colors">{"Johanna B. Panganuron"}</a>
          </p>
        </div>
      </div>
    </footer >
  );
}