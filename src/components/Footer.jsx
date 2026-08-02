import { Link } from "react-router-dom";
import { FaFacebookF, FaXTwitter, FaInstagram, FaYoutube } from "react-icons/fa6";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Browse Games", to: "/browse" },
  { label: "My Cart", to: "/cart" },
];

const categoryLinks = [
  { label: "Shooter", to: "/browse?genre=Shooter" },
  { label: "MMORPG", to: "/browse?genre=MMORPG" },
  { label: "Strategy", to: "/browse?genre=Strategy" },
  { label: "MOBA", to: "/browse?genre=MOBA" },
];


function Footer() {
  return (
    <footer className="bg-base-200  text-base-content border-t border-base-300">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Brand column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3 w-fit">
              <img src="/img/logo.png" alt="logo" className="w-7 h-7" />
              <span className="text-xl font-medium">
                <span className="text-white">Nova</span>
                <span className="text-primary">Gaming</span>
              </span>
            </Link>
            <p className="text-sm opacity-60 mb-4 max-w-xs">
              Your ultimate destination for digital games. Instant delivery,
              unbeatable prices, thousands of titles.
            </p>
            <div className="flex gap-3">
              <a href="#" className="btn btn-circle btn-sm btn-ghost">
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a href="#" className="btn btn-circle btn-sm btn-ghost">
                <FaXTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="btn btn-circle btn-sm btn-ghost">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="btn btn-circle btn-sm btn-ghost">
                <FaYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav>
            <h6 className="font-semibold text-sm mb-3 uppercase tracking-wide opacity-70">
              Quick Links
            </h6>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav>
            <h6 className="font-semibold text-sm mb-3 uppercase tracking-wide opacity-70">
              Categories
            </h6>
            <ul className="flex flex-col gap-2">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      
    </footer>
  );
}

export default Footer;