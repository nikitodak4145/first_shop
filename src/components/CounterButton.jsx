import { useState } from "react"

export default function CounterButton({count, setCount}){
    return(
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
        <button className="px-4 py-2 bg-white text-slate-700 font-semibold rounded-md shadow-sm border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 active:scale-95 transition-all"
         onClick={()=> setCount(count + 1)}>          
         +1
         </button>
        <button className="px-4 py-2 bg-white text-slate-700 font-semibold rounded-md shadow-sm border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 active:scale-95 transition-all" 
        onClick={()=> setCount(count - 1)}>
            -1
        </button>
    </div>
    

    )
}