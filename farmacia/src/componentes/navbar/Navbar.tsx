import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Título */}
        <h1 className="text-2xl font-bold text-green-700">
          Farmácia
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-green-700 border-b-2 border-green-700"
                    : "text-gray-600 hover:text-green-600"
                }`
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/produtos"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-green-700 border-b-2 border-green-700"
                    : "text-gray-600 hover:text-green-600"
                }`
              }
            >
              Produtos
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contato"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-green-700 border-b-2 border-green-700"
                    : "text-gray-600 hover:text-green-600"
                }`
              }
            >
              Contato
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
