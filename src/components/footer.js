const Footer = () => {
  return (
    <footer className="border-t border-stone-200 bg-[#f7efe6] py-8">
      <div className="site-shell flex flex-col items-center justify-between gap-3 text-center text-sm text-stone-600 md:flex-row md:text-left">
        <p>&copy; 2026 Butcher&apos;s Shop. Fresh cuts, dependable service.</p>
        <div className="flex items-center gap-5">
          <a href="#products" className="hover:text-stone-950">
            Selection
          </a>
          <a href="#about" className="hover:text-stone-950">
            About
          </a>
          <a href="#contact" className="hover:text-stone-950">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
