
import { ShoppingCart } from "lucide-react";

const products = [
  { id: 1, name: "Laptop", price: "$1200", stock: "In Stock" },
  { id: 2, name: "Smartphone", price: "$800", stock: "Out of Stock" },
  { id: 3, name: "Headphones", price: "$150", stock: "In Stock" },
];

const Products = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col items-start"
          >
            <ShoppingCart className="text-purple-500 mb-3" size={32} />
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">{product.price}</p>
            <span
              className={`mt-2 px-3 py-1 rounded-full text-sm ${
                product.stock === "In Stock"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {product.stock}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
