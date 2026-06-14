export default function Home() {
  const faqs = [
    {
      q: "What can I buy or sell on RetroForge?",
      a: "Everything retro console related — original hardware parts, custom PCBs, modded shells, FPGA boards, capacitor kits, complete custom builds, and professional modding services."
    },
    {
      q: "How does the marketplace subscription work?",
      a: "For $19/mo you get full access to the buyer dashboard, verified seller listings, direct messaging with builders, and priority support. Sellers also get a storefront and transaction tools."
    },
    {
      q: "Is my payment information secure?",
      a: "Yes. All payments are processed through Lemon Squeezy with bank-level encryption. We never store your card details on our servers."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">RetroForge</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors"
        >
          Get Access
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Maker Marketplace
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
          Build. Source. Trade.<br />
          <span className="text-[#58a6ff]">Retro Console Parts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          The premier marketplace connecting retro gaming enthusiasts, electronics hobbyists, and custom console builders with verified parts suppliers and skilled modders.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start for $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🕹️", title: "Parts Catalog", desc: "Browse thousands of verified retro console parts, PCBs, and mod kits from trusted suppliers." },
            { icon: "🔧", title: "Custom Builds", desc: "Commission skilled builders for one-of-a-kind custom consoles tailored to your specs." },
            { icon: "📦", title: "Seller Storefront", desc: "List your parts or services with a dedicated storefront, analytics, and secure payouts." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">All Access</div>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to buy, sell, and build</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Full buyer & seller dashboards",
              "Unlimited product listings",
              "Direct messaging with builders",
              "Verified supplier badges",
              "Secure marketplace transactions",
              "Priority customer support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} RetroForge. All rights reserved.</p>
      </footer>
    </main>
  );
}
