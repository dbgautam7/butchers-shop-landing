const contactMethods = [
  {
    title: "Phone",
    value: "+977 9869794612",
    href: "tel:+9779869794612",
    description: "Call for same-day orders and availability.",
  },
  {
    title: "Email",
    value: "sushilghimire@gmail.com",
    href: "mailto:sushilghimire@gmail.com",
    description: "Use email for bulk requests and partnerships.",
  },
  {
    title: "WhatsApp",
    value: "Start a chat",
    href: "https://wa.me/9779869794612",
    description: "Send your cut preference and pickup time in minutes.",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="pt-0">
      <div className="site-shell">
        <div className="contact-panel">
          <div className="max-w-2xl">
            <span className="eyebrow text-kicker-light">
              contact and orders
            </span>
            <h2 className="section-title text-white">
              Ready for today&apos;s order or planning the weekend menu?
            </h2>
            <p className="text-body-light mt-5 text-base leading-8">
              Reach out with what you need, how you want it cut, and when you
              want it ready. We&apos;ll help you sort the rest quickly.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="https://wa.me/9779869794612" className="button-primary">
                Order on WhatsApp
              </a>
              <a href="tel:+9779869794612" className="button-secondary">
                Speak to the shop
              </a>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {contactMethods.map((method) => (
              <a key={method.title} href={method.href} className="contact-card">
                <p className="text-kicker-light text-xs uppercase tracking-[0.28em]">
                  {method.title}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {method.value}
                </h3>
                <p className="text-body-light mt-3 text-sm leading-7">
                  {method.description}
                </p>
              </a>
            ))}
          </div>

          <div className="grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
            <div>
              <p className="text-meta-light text-xs uppercase tracking-[0.28em]">
                hours
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                7:00 AM - 8:00 PM daily
              </p>
            </div>
            <div>
              <p className="text-meta-light text-xs uppercase tracking-[0.28em]">
                best for
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                daily cooking, grills, and custom cuts
              </p>
            </div>
            <div>
              <p className="text-meta-light text-xs uppercase tracking-[0.28em]">
                response time
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                fast replies during shop hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
