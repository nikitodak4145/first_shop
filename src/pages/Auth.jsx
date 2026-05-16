import Header from "../Header"
import { useState } from "react"
import { Link } from "react-router-dom"

export default function Auth(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    
    // ВСТАВЬ СЮДА ССЫЛКУ НА СВОЁ ФОНОВОЕ ИЗОБРАЖЕНИЕ
    const backgroundImage = "https://img.freepik.com/free-photo/arrangement-black-friday-shopping-carts-with-copy-space_23-2148667047.jpg?semt=ais_hybrid&w=740&q=80"

    function handleSubmit(event){
        event.preventDefault()
        setError('')

        if (!email.trim()) {
            setError('Введите email')
            return
        }
        if (email.length <= 6) {
            setError('Email должен быть длиннее 6 символов')
            return
        }
        if (!email.includes('@')) {
            setError('Введите корректный email')
            return
        }
        if (!password) {
            setError('Введите пароль')
            return
        }
        if (password.length < 6) {
            setError('Пароль должен быть не менее 6 символов')
            return
        }

        console.log('Форма отправлена:', { email, password })
    }

    return(
        <div className="min-h-screen relative">
            {/* Фоновое изображение */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                {/* Затемнение для читаемости */}
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
            </div>

            {/* Контент */}
            <div className="relative z-10">
                <Header/>
                
                <div className="flex items-center justify-center px-4 py-12">
                    <div className="w-full max-w-md">
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                    Авторизация
                                </h1>
                                <p className="text-gray-600">
                                    Войдите в свой аккаунт
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </span>
                                        <input 
                                            type="email" 
                                            placeholder="example@email.com"
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all text-gray-900 placeholder-gray-400 bg-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Пароль
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </span>
                                        <input 
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Введите пароль"
                                            value={password}
                                            onChange={(event) => setPassword(event.target.value)}
                                            className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all text-gray-900 placeholder-gray-400 bg-white"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                        >
                                            {showPassword ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                                        <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <p className="text-red-700 text-sm">{error}</p>
                                    </div>
                                )}

                                <button 
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 active:scale-95 transform transition-all duration-200 shadow-lg hover:shadow-2xl text-lg tracking-wide"
                                >
                                    Войти
                                </button>
                            </form>

                            <div className="mt-6 text-center space-y-2">
                                <Link 
                                    to="/forgot-password" 
                                    className="text-sm text-purple-600 hover:text-purple-700 transition-colors"
                                >
                                    Забыли пароль?
                                </Link>
                                <p className="text-sm text-gray-600">
                                    Нет аккаунта?{' '}
                                    <Link 
                                        to="/register" 
                                        className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                                    >
                                        Зарегистрироваться
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}