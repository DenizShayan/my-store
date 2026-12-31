export default function Products() {

    const products = [
        {
            id:1,
            name: "laptop",
            price: 1000
        },
        {
            id:2,
            name: "Bass Guitar",
            price: 500
        }
    ]

    return(
        <section className="border p-4">
            <h2 className="text-center mb-4">
                Products Page
            </h2>

            <div className="grid grid-cols-3 gap-4">
            {products.map((product) => (
                <div key={product.id} className="border rounded-lg p-4 text-center bg-white text-gray-900">
                    <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                    <p className="text-lg font-semibold text-blue-700 mb-2">${product.price}</p>
                    <button className="border rounded-lg px-6 py-3 bg-blue-700 text-white hover:bg-blue-800 cursor-pointer transition-colors duration-300"> Add to Cart</button>
                </div>
            ))}
            </div>
        </section>
    );
}