

import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Titles (Client)", href: "/titles/edit" },
  { name: "Categories (Client)", href: "/categories" },
  { name: "Products (Server)", href: "/products" },
  { name: "Profile", href: "/customer/profile" },
  { name: "Dashboard", href: "/customer" },
];

const Header = () => {
  return (
    <header className="w-full bg-pink-100 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-2xl font-bold text-pink-500 tracking-widest select-none">
          dh
        </div>
        <nav>
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-pink-500 hover:text-pink-400 font-medium transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;