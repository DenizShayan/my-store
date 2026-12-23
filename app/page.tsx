export default function Home() {
  return (
    <main className="p-4 space-y-4">

      <header className="border p-4 text-center">
        Header
      </header>

      <nav className="border p-4 text-center">
        Navigation
      </nav>

      <section className="border h-64 grid place-items-center">
        Hero Section
      </section>

      <section className="border p-4 text-center">
        Categories
      </section>

      <section className="border p-4">
        <h2 className="text-center mb-4">
          Featured Products
        </h2>

        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="border h-32 grid place-items-center"
            >
              Product {i + 1}
            </div>
          ))}
        </div>
      </section>

      <footer className="border p-4 text-center">
        Footer
      </footer>

    </main>
  );
}