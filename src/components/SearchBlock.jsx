import { useState } from "react";

export default function SearchBlock({items, setSearchFiltered}){

    const [query, setQuery] = useState("") // Убираем "test"

    function handleChange(event){
        const value = event.target.value
        const listFiltered = items.filter(item =>
            item.name.toLowerCase().includes(value.toLowerCase()) // Исправлено toLocaleLowerCase на toLowerCase
        )

        setSearchFiltered(listFiltered)    
        setQuery(value) // Теперь query обновляется при каждом вводе
    }
    
    return(
        <input type="text"
            value={query} 
            placeholder="Поиск..."
            onChange={handleChange}
        />
    )
}