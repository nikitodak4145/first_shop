import { useState } from "react"

export default function ComponentUseState(){
    const [count, setCount] = useState(0)

    return(
        <div className="p-8 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4 border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-900">Сколько вам лет</h1>
        
        <p className="text-lg text-slate-600">
          Мне <span className="font-mono font-bold text-indigo-600 text-2xl">{count}</span> лет
        </p>
      
        <div className="flex gap-2">
          <button 
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-indigo-600  rounded-lg hover:bg-indigo-700 transition-colors active:scale-95"
          >
            Увеличить
          </button>
          
          <button 
            onClick={() => setCount(count - 1)}
            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors active:scale-95"
          >
            Уменьшить
          </button>
        </div>
      </div>
      
       
    )
}