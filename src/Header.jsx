import { useState } from "react"

function Header(){
const {isAuth, setIsAuth} = useState(false)

    return(
      <header>
        Мой магазин
        {isAuth 
        ? <button onClick={()=> setIsAuth(true)}>Выйти</button>
        : <button  onClick={()=> setIsAuth(false)}>Войти</button>
        }
      </header>
    )
  }
  
  export default Header