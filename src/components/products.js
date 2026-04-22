import Image from "next/image";
import { productsData } from "@/data/products";

const categoryNotes = {
  Chicken: "Everyday staples, grill favorites, and boneless options.",
  Mutton: "Richer cuts prepared for curries, roasting, and slow cooking.",
  Eggs: "Fresh local and household essentials for daily kitchens.",
};

const Products = () => {
  return (
    <section id="products">
      <div className="site-shell">
        <div className="section-heading">
          <span className="eyebrow text-kicker-dark">our selection</span>
          <h2 className="section-title">
            A premium meat counter with products people actually come back for.
          </h2>
          <p className="section-copy">
            From family dinner staples to higher-end cuts for special meals, we
            keep the counter stocked with clean, fresh options that look as good
            as they cook.
          </p>
        </div>

        <div className="space-y-10">
          {productsData.map((category) => (
            <section key={category.category} className="category-panel">
              <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-kicker-dark text-xs font-semibold uppercase tracking-[0.32em]">
                    {category.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-stone-950 md:text-4xl">
                    {category.category} favorites
                  </h3>
                </div>
                <p className="text-body-dark max-w-xl text-sm leading-7">
                  {categoryNotes[category.category]}
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {category.products.map((product) => (
                  <article key={product.name} className="product-card">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                        className="object-cover transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#180f0d] via-[#180f0d]/20 to-transparent" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="text-heading-dark font-serif text-2xl">
                          {product.name}
                        </h4>
                        <span className="price-pill">{product.price}</span>
                      </div>
                      <p className="text-body-dark mt-4 text-sm leading-7">
                        {product.description}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4 text-sm">
                        <span className="text-meta-dark">
                          Prepared with care
                        </span>
                        <a
                          href="#contact"
                          className="text-kicker-dark font-semibold"
                        >
                          Ask availability
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
