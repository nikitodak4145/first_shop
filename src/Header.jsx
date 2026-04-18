import { useState } from "react"

function Header(){
const {isAuth, setIsAuth} = useState(false)

    return(
      <header>
        <h1 className="text-3xl font-bold mb-2">🛋️ Мебельный магазин</h1>
        <p className="text-gray-500 mb-5">Красивая и удобная мебель для вашего дома</p>
        {isAuth 
        ? <button className="text-black" onClick={()=> setIsAuth(true)}>Выйти</button>
        : <button className="text-black"  onClick={()=> setIsAuth(false)}>Войти</button>
        }
      </header>
    )
  }
  
  export default Header