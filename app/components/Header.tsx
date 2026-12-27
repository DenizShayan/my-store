export default function Header() {
    return (
        <header>
            <div>My Store</div>

            <nav>
                <a href="/">Home</a>
                <a href="/products">Products</a>
                <a href="/contact">Contact</a>
            </nav>

            <input 
                type="search"
                placeholder="Search products..."
            />

            <button>Cart (0)</button>
        </header>
    );
    }