import { useState } from "react";

function Navbar() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/?search=${encodeURIComponent(
      search.trim()
    )}`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold text-gray-900"
        >
          News<span className="text-blue-600">Hub</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">

          <a
            href="/"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="/#latest"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Latest
          </a>

          <a
            href="/#categories"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Categories
          </a>

        </div>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex"
        >
          <input
            type="text"
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-48 rounded-l-lg border border-gray-300 px-4 py-2 outline-none"
          />

          <button
            type="submit"
            className="rounded-r-lg bg-gray-900 px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Search
          </button>
        </form>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-300 px-3 py-2 md:hidden"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">

          <div className="flex flex-col gap-4">

            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Home
            </a>

            <a
              href="/#latest"
              onClick={() => setMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Latest
            </a>

            <a
              href="/#categories"
              onClick={() => setMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Categories
            </a>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;