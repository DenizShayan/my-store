export default function Categories() {
    const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Toys & Games'];

    return (
        <section className="border p-4 text-center flex gap-8 ">
            {categories.map((category) => (
                <div key={category} className="border rounded-lg px-8 py-4 bg-gray-500 flex-1">{category}</div>
            ))}
        </section>
    );
}