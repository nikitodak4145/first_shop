import { useState, useEffect } from "react";
import SearchBlock from "./SearchBlock";

export default function MyList() {
    const [items, setItems] = useState([])
    const [filteredItems, setFilteredItems] = useState([])
    
    // Состояния для фильтров
    const [searchQuery, setSearchQuery] = useState("")
    const [minPrice, setMinPrice] = useState("")
    const [maxPrice, setMaxPrice] = useState("")

    // Загрузка товаров (1 раз)
    useEffect(() => {
        setTimeout(() => {
            const data = [
                { id: '1', name: 'один', price: 142 },
                { id: '2', name: 'два', price: 134 },
                { id: '3', name: 'три', price: 125 }
            ]
            setItems(data)
            setFilteredItems(data)
        }, 3000)
    }, [])

    // ПРИМЕНЯЕМ ФИЛЬТРЫ ПРИ ИЗМЕНЕНИИ ЛЮБОГО УСЛОВИЯ
    useEffect(() => {
        let result = [...items]
        
        // Фильтр по поиску
        if (searchQuery) {
            result = result.filter(item =>
                item.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }
        
        // Фильтр по мин цене
        if (minPrice !== "") {
            result = result.filter(item => item.price >= Number(minPrice))
        }
        
        // Фильтр по макс цене
        if (maxPrice !== "") {
            result = result.filter(item => item.price <= Number(maxPrice))
        }
        
        setFilteredItems(result)
    }, [items, searchQuery, minPrice, maxPrice]) // ← ВАЖНО: зависимости

    function removeItem(id) {
        const updateList = items.filter((item) => item.id != id)
        setItems(updateList)
    }

    if (items.length === 0) {
        return <h3>Загрузка...</h3>
    }

    return (
        <div className="flex flex-col gap-10 w-50">
            <h2>состояние useEffect</h2>
            
            {/* SearchBlock - передаем searchQuery и setSearchQuery */}
            <SearchBlock 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
            
            {/* Фильтр по цене */}
            <div className="flex gap-4">
                <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Мин цена"
                    className="border p-2"
                />
                <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Макс цена"
                    className="border p-2"
                />
            </div>
            
            {/* Список товаров */}
            {filteredItems.map((item) => (
                <div key={item.id} className="border border-red-500">
                    <h2>{item.name}</h2>
                    <h2>{item.price}$</h2>
                    <button onClick={() => removeItem(item.id)}>Delete</button>
                </div>
            ))}
            
            {filteredItems.length === 0 && (
                <div>Нет товаров</div>
            )}
        </div>
    )
}