import Head from "next/head";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Products from "@/components/products";

// Main page component for Next.js
const HomePage = () => {
  return (
    <>
      <Head>
        <title>Butcher&apos;s Shop | Fresh Cuts, Daily Quality</title>
        <meta
          name="description"
          content="Premium butcher shop landing page featuring fresh daily cuts, custom orders, and fast contact options for local customers."
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Head>

      <div className="page-surface min-h-screen space-y-10">
        <Header />
        <Products />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
