import { useState } from "react";
import AddCount from "../ui/AddCount";
import {Link} from 'react-router-dom'

export default function ProductCard({ 
  image, 
  title, 
  description, 
  price,
  oldPrice,
  discount
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Расчет цены со скидкой
  const discountedPrice = discount 
    ? (parseFloat(price) * (1 - discount / 100)).toFixed(2) 
    : price;

  const handleBuy = (e) => {
    e.stopPropagation();
    setCount(1);
    setIsVisible(true);
  };
  
  const id = Math.floor(Math.random() * 10) + 1;

  return (
    <div className="group max-w-xs bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden h-60">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs px-3 py-1 rounded-full">
          New
        </span>
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-2xl font-bold text-gray-900">
              {discountedPrice} BYN
            </span>
            {oldPrice && (
              <span className="text-sm text-gray-400 line-through">
                {oldPrice} BYN
              </span>
            )}
            {!oldPrice && discount > 0 && (
              <span className="text-sm text-gray-400 line-through">
                {price} BYN
              </span>
            )}
          </div>
        </div>

        {!isVisible ? (
          <button 
            className="w-full bg-blue-600 text-black font-semibold py-3 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition-all"
            onClick={handleBuy}
          >
            Купить
          </button>
        ) : (
          <div className="animate-in fade-in zoom-in duration-200">
            <AddCount count={count} setCount={setCount} setIsVisible={setIsVisible} />
            <Link to={'/bin/' +id}>
            <button 
              onClick={() => console.log(`${count} товаров`, id)}
              className="w-full mt-2 bg-green-600 text-black font-semibold py-2 rounded-xl hover:bg-green-700 transition-all"
            >
              Добавить в корзину
            </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}