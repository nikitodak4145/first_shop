export default function SampleButton({children}) {
    return (
      <div>
        <button
          className="px-5 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg shadow-md 
                     hover:bg-emerald-700 active:bg-emerald-800 
                     hover:translate-y-[1px] active:translate-y-[2px] 
                     transition-all duration-200 "
        >
          {children}
        </button>
      </div>
    );
  }
  