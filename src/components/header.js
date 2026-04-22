import Image from "next/image";

const highlights = [
  "Farm-fresh chicken and mutton",
  "Custom cuts prepared to order",
  "Same-day pickup and delivery options",
];

const stats = [
  { value: "5k+", label: "happy family orders" },
  { value: "100%", label: "fresh-cut daily" },
  { value: "7 days", label: "a week availability" },
];

const Header = () => {
  return (
    <header className="relative overflow-hidden border-b border-white/10">
      <div className="site-shell relative z-10">
        <nav className="sticky top-0 z-30 mx-auto mt-4 flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[rgba(20,12,10,0.66)] px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur md:px-6">
          <a className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-br from-amber-300 to-orange-500 text-sm font-black uppercase tracking-[0.3em] text-stone-950">
              BS
            </span>
            <div>
              <p className="font-serif text-lg text-white">
                Butcher&apos;s Shop
              </p>
              <p className="text-meta-light text-xs uppercase tracking-[0.3em]">
                Fresh cuts daily
              </p>
            </div>
          </a>

          <div className="text-body-light hidden items-center gap-6 text-sm md:flex">
            <a href="#products" className="nav-link">
              Selection
            </a>
            <a href="#about" className="nav-link">
              Why us
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>

          <a href="tel:+9779869794612" className="button-secondary text-sm">
            Call now
          </a>
        </nav>

        <div className="relative grid min-h-[calc(100vh-1rem)] items-center gap-14 py-10 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-20">
          <div className="max-w-2xl">
            <span className="eyebrow reveal">
              premium butcher shop in your neighborhood
            </span>
            <h1 className="hero-title reveal reveal-delay-1">
              Rich flavor, clean cuts, and a storefront that feels worth the
              trip.
            </h1>
            <p className="hero-copy reveal reveal-delay-2">
              We prepare fresh chicken, mutton, eggs, and specialty orders with
              the kind of care that turns a quick purchase into a trusted weekly
              ritual.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row reveal reveal-delay-3">
              <a href="#products" className="button-primary">
                Explore premium cuts
              </a>
              <a href="#contact" className="button-secondary">
                Order on WhatsApp
              </a>
            </div>

            <ul className="text-body-light mt-10 grid gap-3 text-sm sm:grid-cols-3 reveal reveal-delay-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 reveal reveal-delay-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.8rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-5"
                >
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-meta-light mt-1 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative reveal reveal-delay-2">
            <div className="absolute -right-8 top-10 hidden h-28 w-28 rounded-full bg-orange-500/25 blur-3xl lg:block" />
            <div className="absolute -left-10 bottom-10 hidden h-28 w-28 rounded-full bg-amber-200/20 blur-3xl lg:block" />

            <div className="hero-card">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#1e120f] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
                <div className="relative overflow-hidden rounded-[1.6rem]">
                  <Image
                    src="/images/chicken.jpg"
                    alt="Fresh butcher selection"
                    width={900}
                    height={1100}
                    priority
                    className="h-[26rem] w-full object-cover object-center md:h-[34rem]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0d] via-[#1a0f0d]/10 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#fff5ec] backdrop-blur">
                    Since 2020
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <div className="rounded-[1.4rem] border border-white/10 bg-[rgba(18,10,8,0.76)] p-4 backdrop-blur">
                      <p className="text-xs uppercase tracking-[0.24em] text-amber-200">
                        Today&apos;s promise
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        Freshly cut, neatly packed, and ready before your meal
                        prep starts.
                      </p>
                    </div>
                    <div className="rounded-[1.4rem] border border-white/10 bg-[rgba(18,10,8,0.82)] p-4 text-left backdrop-blur">
                      <p className="text-meta-light text-xs uppercase tracking-[0.24em]">
                        Open hours
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        7:00 AM - 8:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-note floating-note-top">
                <span className="text-meta-light text-xs uppercase tracking-[0.26em]">
                  weekly bestseller
                </span>
                <p className="mt-2 text-base font-semibold text-white">
                  Boneless chicken prepared for quick curries and grills.
                </p>
              </div>

              <div className="floating-note floating-note-bottom">
                <span className="text-meta-light text-xs uppercase tracking-[0.26em]">
                  ready for delivery
                </span>
                <p className="mt-2 text-base font-semibold text-white">
                  Order by phone or WhatsApp and pick your preferred cut size.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
