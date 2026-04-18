import { useState } from "react";
import ProductCard from "./ProductCard";
export default function ProductList() {
  const [items, setItems] = useState([
    { id: 1, name: "Клубничка", price: 100, image: "https://picsum.photos/300/200" },
    { id: 2, name: "Джостик", price: 120, image: "https://picsum.photos/300/190" },
    { id: 3, name: "Мяч", price: 130, image: "https://picsum.photos/300/199" },
    { id: 4, name: "Вишенка", price: 90, image: "https://picsum.photos/300/195" },
    { id: 5, name: "Яблочко", price: 80, image: "https://picsum.photos/300/197" },
    { id: 6, name: "Арбуз", price: 150, image: "https://picsum.photos/300/198" },
    { id: 7, name: "Банан", price: 60, image: "https://picsum.photos/300/196" },
    { id: 8, name: "Апельсин", price: 110, image: "https://picsum.photos/300/194" },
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