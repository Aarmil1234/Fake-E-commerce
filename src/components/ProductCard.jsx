import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="border rounded p-3 shadow hover:shadow-lg transition">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-48 object-contain mb-3"
        />
        <h2 className="text-lg font-semibold">{product.title}</h2>
        <p className="text-gray-500">${product.price}</p>
      </div>
    </Link>
  );
}
