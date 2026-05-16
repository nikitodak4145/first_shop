import { Link } from "react-router-dom"

function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Логотип */}
          <Link to="/" className="flex items-center gap-3">
            <span className="text-4xl">🛋️</span>
            <div>
              <h1 className="text-2xl font-bold text-white">Мебельный магазин</h1>
              <p className="text-sm text-blue-100">Красивая и удобная мебель для вашего дома</p>
            </div>
          </Link>

          {/* Кнопки справа */}
          <div className="flex items-center gap-3">
            {/* Админка */}
            <Link 
              to="/add-product"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/20 text-white font-medium hover:bg-white/30 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Админка
            </Link>

            {/* Кнопка Войти */}
            <Link 
              to="/login"
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all bg-white text-indigo-700 hover:bg-indigo-50 shadow-md"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Войти
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header