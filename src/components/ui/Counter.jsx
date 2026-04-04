import { useState } from "react"
import CounterView from "../CounterView"
import CounterButton from "../CounterButton"
import { useEffect } from "react"

export default function Counter(){
const [count, setCount] = useState(0)

function greetHello(name){
    console.log ('Привет' + name);
}

useEffect(()=>{
    console.log('Значение count = ', count);
}, [count])

    return(
        <div className="p-4">
            <h2>Общий счетчик</h2>
            <CounterView  count={count}/>
            <CounterButton count={count} setCount={setCount}/>


        </div>
    )
}