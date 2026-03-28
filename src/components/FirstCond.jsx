import { useState } from "react"

export default function FirstCond() {
    const [isVisible, setIsVisible] = useState(true)

    const age = 25
    const message = age >= 18 ? "Доступ разрешен" : "Доступ запрещен"

    return(
        <div>
            <h1>Условный рендеринг</h1>
            {isVisible 
            ?<p>Компонент отображается</p>
            : <p>Компонент скрыт</p> }

            <button onClick={() => setIsVisible(!isVisible)}> Изменить отоброажение </button>
        </div>
        
    )
}