export default function AddCount({ count, setCount }) {
 
    const safeCount = Number(count) || 0;
  
    return (
      <div className="flex items-center justify-between w-full gap-2">

        <button 
          type="button"
          className="flex-1 px-4 py-2 bg-white text-rose-600 font-bold rounded-xl shadow-sm border border-slate-200 hover:bg-rose-50 active:scale-95 transition-all"
          onClick={(e) => {
            e.stopPropagation(); // Чтобы не срабатывал клик по всей карточке
            setCount(Math.max(0, safeCount - 1));
          }}
        >
          -1
        </button>
  

        <span className="px-4 font-bold text-slate-800 text-lg min-w-[40px] text-center">
          {safeCount}
        </span>
  
        <button 
          type="button"
          className="flex-1 px-4 py-2 bg-white text-indigo-600 font-bold rounded-xl shadow-sm border border-slate-200 hover:bg-indigo-50 active:scale-95 transition-all"
          onClick={(e) => {
            e.stopPropagation();
            setCount(safeCount + 1);
          }}
          
        >
          +1
        </button>
      </div>
    );
  }
  