export default function CounterView({count}){
    return(
        <div className="max-w-xs p-6 bg-white border border-slate-200 rounded-xl shadow-sm transition-all hover:shadow-md">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
            Текущее значение
        </p>
        <p className="mt-2 text-3xl font-bold text-indigo-600">
            {count}
        </p>
    </div>
    
    )
}