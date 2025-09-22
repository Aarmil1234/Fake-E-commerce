import { useEffect, useState } from "react";
import { getProducts, getCategories } from "../api/productApi";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    getProducts().then(setProducts);
    getCategories().then(setCategories);
  }, []);

  const filtered = category ? products.filter(p => p.category === category) : products;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">🛍 E-Commerce Store</h1>
      <FilterBar categories={categories} selectedCategory={category} setCategory={setCategory} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
