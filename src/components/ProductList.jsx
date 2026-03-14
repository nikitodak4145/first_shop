import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [items, setItems] = useState([
    { id: "1", image: "https://picsum.photos/300/200", title: "Клубничка", description: "очень вкусно", price: "100", discount: 50 },
    { id: "2", image: "https://picsum.photos/300/190", title: "Джостик", description: "очень вкусно", price: "120", discount: 30 },
    { id: "3", image: "https://picsum.photos/300/199", title: "Мяч", description: "очень вкусно", price: "130", discount: 40 },
    { id: "4", image: "https://picsum.photos/300/195", title: "Вишенка", description: "очень вкусно", price: "90", discount: 20 },
    { id: "5", image: "https://picsum.photos/300/197", title: "Яблочко", description: "очень вкусно", price: "122", discount: 25 },
  ]);

  function removeItem(id) {
    const updateList = items.filter((item) => item.id !== id);
    setItems(updateList);
    console.log("удален элемент с id:", id);
  }

  return (
    <div className="flex flex-wrap gap-5 mt-15">
      {items.map((item) => (
        <div key={item.id} className="relative">
          <ProductCard
            image={item.image}
            title={item.title}
            description={item.description}
            price={item.price}
            discount={item.discount}
          />
          <button
            onClick={() => removeItem(item.id)}
            className="absolute -top-2 -right-2 bg-red-500 text-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-all z-10 shadow-lg"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}