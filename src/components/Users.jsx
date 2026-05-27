import { useState } from "react"
import { useEffect } from "react"




export default function Users(){
     const [users, setUsers] = useState([])

    //  useEffect(()=> {
    //     fetch("https://69f2147bb15130b9735280c3.mockapi.io/users")
    //     .then(res=>res.json())
    //     .then(data=>{console.log(data)
    //     setUsers(data)
    // })

    //  }, [])

    return(
        <div>
            Пользователи
            {users.map((user)=> (
                <div>
                    <p>имя {user.name}</p>
                    <p>возраст {user.age}</p>
                    <br></br>
                </div>
                
            ))}
        </div>
    )
}