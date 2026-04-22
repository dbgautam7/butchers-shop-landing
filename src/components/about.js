import { aboutUsData } from "@/data/about";

const processSteps = [
  {
    title: "Source carefully",
    description:
      "We prioritize dependable local supply and standards we can stand behind.",
  },
  {
    title: "Cut to order",
    description:
      "From curry-size pieces to boneless prep, we tailor the cut for the dish.",
  },
  {
    title: "Pack for freshness",
    description:
      "Orders are packed neatly for transport, storage, and same-day cooking.",
  },
];

const About = () => {
  return (
    <section id="about" className="pt-0">
      <div className="site-shell">
        <div className="feature-frame">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <span className="eyebrow text-kicker-light">
                why customers stay
              </span>
              <h2 className="section-title text-white">
                We built the shop around trust, not just transactions.
              </h2>
              <p className="text-body-light mt-5 max-w-2xl text-base leading-8">
                Since 2020, Butcher&apos;s Shop has served homes that want
                cleaner prep, better product quality, and people behind the
                counter who know what they&apos;re recommending.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">2020</p>
                  <p className="text-meta-light mt-2 text-sm">
                    serving families since
                  </p>
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">Custom</p>
                  <p className="text-meta-light mt-2 text-sm">
                    cut styles on request
                  </p>
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">Daily</p>
                  <p className="text-meta-light mt-2 text-sm">
                    fresh stock rotation
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-4">
                {processSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 font-bold text-stone-950">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="text-body-light mt-2 text-sm leading-7">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-meta-light text-xs uppercase tracking-[0.28em]">
                    what makes us different
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-white">
                    Better than a basic meat counter
                  </h3>
                </div>
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-amber-200">
                  trusted local shop
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {aboutUsData.map((point) => (
                  <div
                    key={point}
                    className="text-body-light rounded-[1.3rem] border border-white/10 bg-[#221513] p-4 text-sm leading-7"
                  >
                    <span className="mr-2 text-amber-300">+</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
