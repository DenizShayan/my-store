export default function Header() {
    return (
        <header className="flex items-center justify-between gap-6 bg-white p-8 py-4 text-gray-900">
            <div className="text-7xl font-bold text-blue-700">My Store</div>

            <nav className="flex gap-6">
                <a href="/">Home</a>
                <a href="/products">Products</a>
                <a href="/contact">Contact</a>
            </nav>

            <input className="rounded-lg border border-gray-300 py-2 px-4 w-100 "
                type="search"
                placeholder="Search products..."
            />

            <button className="rounded-lg bg-gray-900 py-3 px-6 text-white hover:bg-gray-600 transition-colors duration-300">
                Cart (0)
            </button>

        </header>
    );
}