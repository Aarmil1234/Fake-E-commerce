import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductDetail } from "../api/productApi";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductDetail(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <div className="flex gap-6 mt-4">
        <img src={product.image} alt={product.title} className="w-60 h-60 object-contain" />
        <div>
          <p className="text-xl font-semibold">${product.price}</p>
          <p className="mt-2">{product.description}</p>
          <p className="text-gray-500 mt-2">Category: {product.category}</p>
        </div>
      </div>
    </div>
  );
}
