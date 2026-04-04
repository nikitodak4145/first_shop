import { useState } from "react";
import { useEffect } from "react";
import SearchBlock from "./SearchBlock";

export default function MyList() {
    const [items, setItems] = useState([])
    const [filteredItems, setFilteredItems] = useState([])
    
    // Убираем неиспользуемый state search
    // const [search, setSearch] = useState("")

    useEffect(()=>{
        console.log("hello"); // Убираем name, так как он не определён
        setTimeout(()=>{
            const data =  [
                {id: '1', name: 'один', price: '142'},
                {id: '2', name: 'два', price:'134'},
                {id: '3', name: 'три', price:'125'}
            ]
            setItems(data)
            setFilteredItems(data)
        }, 3000)
    }, [])

    function removeItem(id){
        const updateList = items.filter((item)=> item.id != id)
        setItems(updateList)
        setFilteredItems(updateList) // Важно: обновляем и отфильтрованный список
        console.log('удален', updateList);
    }

    // Исправляем проверку на загрузку
    if(items.length === 0){
        return <h3>Загрузка...</h3>
    }
    
    return(
        <div className="flex flex-col gap-10 w-50">
            <h2>сотояние useEffect</h2>
            {/* Передаём нужные пропсы в SearchBlock */}
            <SearchBlock 
                items={items} 
                setSearchFiltered={setFilteredItems}
            />
            {filteredItems.map((item)=> (
                <div key={item.id} className="border border-red-500">
                    <h2>{item['name']}</h2>
                    <h2>{item['price']}$</h2>
                    <button onClick={()=>removeItem(item.id)}>Delete</button>
                </div>
            ))}
        </div>
    )
}