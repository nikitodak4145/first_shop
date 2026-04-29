import { useState, useRef, useEffect, useMemo } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [items, setItems] = useState([
   
  ]);

  useEffect(()=> {
    
    fetch("https://69f2147bb15130b9735280c3.mockapi.io/products")
    .then(res=>res.json())
    .then(data=>{console.log(data)
    setItems(data)
})

 }, [])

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