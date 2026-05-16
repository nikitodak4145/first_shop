import { useState } from "react";
import AddCount from "../ui/AddCount";
import { Link } from 'react-router-dom';

export default function ProductCard({ 
  id,
  image, 
  title, 
  description, 
  price,
  oldPrice,
  discount
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const discountedPrice = discount 
    ? (parseFloat(price) * (1 - discount / 100)).toFixed(2) 
    : price;

  const handleBuy = (e) => {
    e.stopPropagation();
    setCount(1);
    setIsVisible(true);
  };

  return (
    <div className="group max-w-xs bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      {/* Картинка и название кликабельны */}
      <Link to={`/product/${id}`} className="block">
        <div className="relative overflow-hidden h-60">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
          <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            Новинка
          </div>
          {discount > 0 && (
            <span className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-rose-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="p-6 bg-gradient-to-b from-white to-gray-50">
        <Link to={`/product/${id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{description}</p>
        </Link>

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
          </div>
        </div>

        <div>
          {!isVisible ? (
            <button 
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 active:scale-95 transform transition-all duration-200 text-sm tracking-wide uppercase"
              onClick={handleBuy}
            >
              Купить
            </button>
          ) : (
            <div className="animate-in fade-in zoom-in duration-200">
              <AddCount count={count} setCount={setCount} setIsVisible={setIsVisible} />
              <Link to={`/bin/${id}`}>
                <button 
                  className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold py-3 rounded-xl hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl active:scale-95 transform transition-all duration-200 text-sm tracking-wide uppercase"
                >
                  В корзину
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}