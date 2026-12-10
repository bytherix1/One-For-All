import { NavLink } from "react-router-dom";

const Footer = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <footer className="border-t bg-gray-100 px-3 py-5">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-row justify-center">
          <div className="border-r border-gray-300 pr-8 w-1/3">
            <h3 className="text-2xl font-bold text-blue-600">One For All</h3>
            <p>
              One For All is a subscription-based Software-as-a-Service platform
              operated by Bytherix, serving all types of businesses from one
              product.
            </p>
          </div>
          <div className="flex flex-col items-start border-r border-gray-300 pr-8 w-fit ml-4 pl-2">
            <h3 className="mb-4 font-semibold text-gray-800">Quick Links</h3>

            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-600 hover:text-blue-600"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-3 border-t border-gray-300 pt-2 text-center text-sm text-gray-600">
          © 2026 OneForAll. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
