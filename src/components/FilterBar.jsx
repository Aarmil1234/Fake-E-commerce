export default function FilterBar({ categories, selectedCategory, setCategory }) {
  return (
    <div className="flex gap-4 my-4">
      <button 
        className={`px-4 py-2 border rounded ${selectedCategory === "" ? "bg-blue-500 text-white" : ""}`} 
        onClick={() => setCategory("")}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`px-4 py-2 border rounded ${selectedCategory === cat ? "bg-blue-500 text-white" : ""}`}
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
