import { useState } from "react"

export default function TestForm(){
const [text, setText] = useState("hello")
    return(
        <div >
            <h1 >Первая форма</h1>
            <input
             type="text" 
             value={text}
             onChange={(event)=> {
                setText()
                console.log(event.target.value)
             }}
             />
             <p>{text}</p>
        </div>
    )
}