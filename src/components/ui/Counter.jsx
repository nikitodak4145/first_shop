import { useState } from "react"
import CounterView from "../CounterView"
import CounterButton from "../CounterButton"

export default function Counter(){
const [count, setCount] = useState(0)

function greetHello(name){
    console.log ('Привет' + name);
}

    return(
        <div className="p-4">
            <h2>Общий счетчик</h2>
            <CounterView  count={count}/>
            <CounterButton count={count} setCount={setCount}/>


        </div>
    )
}