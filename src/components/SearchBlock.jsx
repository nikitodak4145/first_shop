import { useState } from "react";

export default function SearchBlock({ items, onSearch }) {
    const [query, setQuery] = useState("")

    function handleChange(event) {
        const value = event.target.value
        setQuery(value)
        
        // Вызываем функцию из родителя
        if (onSearch) {
            onSearch(value)
        }
    }
    
    return(
        <input type="text"
            value={query} 
            placeholder="Поиск..."
            onChange={handleChange}
        />
    )
}