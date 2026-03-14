import { useState } from "react";

export default function MyList() {
    const [items, setItems] = useState([
        {id: '1', name: 'один', price: '142'},
        {id: '2', name: 'два', price:'134'},
        {id: '3', name: 'три' , price:'125'}
    ])


    function removeItem(id){
        const updateList = items.filter((item)=> item.id != id)
        setItems(updateList)
        console.log('удален', updateList);


    }
    return(
        <div className="flex flex-col gap-10 w-50">
            {items.map((item)=> (
                <div key={item.id} className="border border-red-500">
                    <h2 >{item['name']}</h2>
                    <h2>{item['price']}$</h2>
                        <button onClick={()=>removeItem(item.id) }>Delete</button>
                </div>
               
                
            ))}
        </div>

    )
}