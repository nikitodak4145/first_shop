import { useState, useRef, useMemo } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
<<<<<<< HEAD
  const [items] = useState([
    { id: 1, image: "https://www.bigberthaoriginal.se/cdn/shop/products/lounge-pug-saccosacksoffa-josephine-klassisk-manchestertyg-minkbrun_LPJOSOFACMI_01_V2_650x650.jpg?v=1677662802", title: "Диван 'Комфорт'", description: "Мягкий диван", price: 899, oldPrice: 1299, discount: 31 },
    { id: 2, image: "https://m.media-amazon.com/images/I/91OYjjcOq9L._AC_SY300_SX300_QL70_ML2_.jpg", title: "Кровать 'Сон'", description: "Ортопедическая", price: 699, oldPrice: 999, discount: 30 },
    { id: 3, image: "https://m.media-amazon.com/images/I/51HThG-5sUL._AC_SY300_SX300_QL70_ML2_.jpg", title: "Стол", description: "Дубовый массив", price: 449, oldPrice: 649, discount: 31 },
    { id: 4, image: "https://www.askoab.se/59253-medium_default/stol-svikt-bowl-svart-tyg.jpg", title: "Стул 'Венге'", description: "Эргономичный", price: 89, oldPrice: 149, discount: 40 },
    { id: 5, image: "https://m.media-amazon.com/images/I/81Hz8Zk9dwL._AC_SX679_.jpg", title: "Шкаф-купе", description: "3 секции", price: 1299, oldPrice: 1899, discount: 32 },
    { id: 6, image: "https://www.bigberthaoriginal.se/cdn/shop/products/lounge-pug-sittsack-fatolj-stol-sittsack-klassisk-manchestertyg-teal_LPARMCTBL_01_650x650.jpg?v=1647948480", title: "Кресло 'Релакс'", description: "Для отдыха", price: 299, oldPrice: 449, discount: 33 },
    { id: 7, image: "https://m.media-amazon.com/images/I/51denfCjjOL._AC_SY300_SX300_QL70_ML2_.jpg", title: "Комод", description: "4 ящика", price: 349, oldPrice: 499, discount: 30 },
    { id: 8, image: "https://m.media-amazon.com/images/I/71aIEiRbv3L._AC_SX679_.jpg", title: "Журнальный столик", description: "Стеклянный", price: 159, oldPrice: 249, discount: 36 },
    { id: 9, image: "https://m.media-amazon.com/images/I/61MQjdLjldL._AC_SY300_SX300_QL70_ML2_.jpg", title: "Полка настенная", description: "Для книг", price: 69, oldPrice: 119, discount: 42 },
    { id: 10, image: "https://cdn.abicart.com/shop/images/217377403-origpic-2635ce/ws53/121653/art53/h7403/tv1.jpg?max-width=1080&max-height=1080&quality=95&fmt=avif", title: "Тумба под ТВ", description: "С полками", price: 199, oldPrice: 299, discount: 33 },
    { id: 11, image: "https://m.media-amazon.com/images/I/71ToOF8oSFL._AC_SY300_SX300_QL70_ML2_.jpg", title: "Барный стул", description: "Регулировка", price: 99, oldPrice: 159, discount: 38 },
    { id: 12, image: "https://m.media-amazon.com/images/I/71848CwWjCL._AC_SY300_SX300_QL70_ML2_.jpg", title: "Пуф мягкий", description: "Велюр", price: 79, oldPrice: 129, discount: 39 },
    { id: 13, image: "https://m.media-amazon.com/images/I/71Hmj3fGkIL._AC_SX679_.jpg", title: "Этажерка", description: "Для ванной", price: 149, oldPrice: 229, discount: 35 },
    { id: 14, image: "https://content.cylindo.com/api/v2/4608/products/27191305/frames/1/27191305.webp?size=1024&feature=1:302_TIME_BLUSH&feature=LEGS:black_metal", title: "Кушетка", description: "Для прихожей", price: 399, oldPrice: 599, discount: 33 },
    { id: 15, image: "data:image/webp;base64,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", title: "Письменный стол", description: "С ящиками", price: 279, oldPrice: 399, discount: 30 },
  ]);

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortType, setSortType] = useState("default");
  const [openBlock, setOpenBlock] = useState(null);
  const closeTimerRef = useRef(null);

  const handleMouseEnter = (block) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenBlock(block);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenBlock(null);
      closeTimerRef.current = null;
    }, 300);
  };

  // ОПТИМИЗАЦИЯ: useMemo чтобы не пересчитывать при каждом рендере
  const filtered = useMemo(() => {
    let result = [...items];

    if (search.trim()) {
      result = result.filter(i =>
        i.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (minPrice !== "") {
      result = result.filter(i => i.price >= Number(minPrice));
    }
    if (maxPrice !== "") {
      result = result.filter(i => i.price <= Number(maxPrice));
    }

    if (sortType === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortType === "name_asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortType === "name_desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [items, search, minPrice, maxPrice, sortType]);

  const getSortLabel = () => {
    switch (sortType) {
      case "price_asc": return "Цена ↑";
      case "price_desc": return "Цена ↓";
      case "name_asc": return "Название А-Я";
      case "name_desc": return "Название Я-А";
      default: return "Сортировка";
    }
  };

  const applyPriceFilter = () => {
    setOpenBlock(null);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const resetPriceFilter = () => {
    setMinPrice("");
    setMaxPrice("");
    setOpenBlock(null);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };
=======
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
>>>>>>> 46d493bd4c51aa4f9b84f34aeb5660aedca0ecd7

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
        <div className="relative w-full lg:w-96">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder=" Поиск мебели..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900"
          />
          <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>

        <div className="flex gap-3">
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("price")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all font-medium text-gray-800">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Цена
            </button>
            
            {openBlock === "price" && (
              <div 
                className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-20"
                onMouseEnter={() => handleMouseEnter("price")}
                onMouseLeave={handleMouseLeave}
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-800 mb-2">От</label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="0 BYN"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>
                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-800 mb-2">До</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="1500 BYN"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>
                <button 
                  onClick={applyPriceFilter}
                  className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition"
                >
                  Применить
                </button>
                {(minPrice || maxPrice) && (
                  <button 
                    onClick={resetPriceFilter}
                    className="w-full mt-2 text-gray-700 text-sm py-2 hover:text-gray-900 transition font-medium"
                  >
                    Сбросить
                  </button>
                )}
              </div>
            )}
          </div>

          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("sort")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all font-medium text-gray-800">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>
              {getSortLabel()}
            </button>
            
            {openBlock === "sort" && (
              <div 
                className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-20"
                onMouseEnter={() => handleMouseEnter("sort")}
                onMouseLeave={handleMouseLeave}
              >
                {[
                  { value: "default", label: "По умолчанию" },
                  { value: "price_asc", label: "Цена ↑" },
                  { value: "price_desc", label: "Цена ↓" },
                  { value: "name_asc", label: "Название А-Я" },
                  { value: "name_desc", label: "Название Я-А" },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => { setSortType(opt.value); setOpenBlock(null); }}
                    className={`block w-full text-left px-4 py-2.5 hover:bg-gray-50 transition ${
                      sortType === opt.value ? "text-blue-600 font-medium bg-blue-50" : "text-gray-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {(minPrice || maxPrice || sortType !== "default") && (
        <div className="flex flex-wrap gap-2 mb-5 pb-3 border-b border-gray-100">
          {minPrice && (
            <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
              от {minPrice} BYN
              <button onClick={() => setMinPrice("")} className="hover:text-blue-900">✕</button>
            </span>
          )}
          {maxPrice && (
            <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
              до {maxPrice} BYN
              <button onClick={() => setMaxPrice("")} className="hover:text-blue-900">✕</button>
            </span>
          )}
          {sortType !== "default" && (
            <span className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
              {getSortLabel()}
              <button onClick={() => setSortType("default")} className="hover:text-gray-900">✕</button>
            </span>
          )}
        </div>
      )}

      <div className="text-gray-700 text-sm mb-4">Найдено {filtered.length} товаров</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(item => (
          <ProductCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
            price={item.price}
            oldPrice={item.oldPrice}
            discount={item.discount}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4"></div>
          <p className="text-gray-600 text-lg">Ничего не найдено</p>
        </div>
      )}
    </div>
  );
}