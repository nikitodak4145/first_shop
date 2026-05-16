import { Link } from 'react-router-dom' 
import { useEffect, useState } from "react" 
import { useParams } from 'react-router-dom' 

export default function ProductPage(){
  const params = useParams()
  const [productData, setProductData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(()=>{
    setLoading(true)
    fetch("https://69f2147bb15130b9735280c3.mockapi.io/products/" + params.id)
      .then((res)=>res.json())
      .then((data)=>{
        setProductData(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Загрузка товара...</p>
        </div>
      </div>
    )
  }

  if (!productData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <p className="text-gray-600 text-xl">Товар не найден</p>
          <Link to="/" className="mt-4 inline-block text-indigo-600 hover:text-indigo-700 font-medium">
            ← Вернуться к товарам
          </Link>
        </div>
      </div>
    )
  }

  const discountedPrice = productData.discount 
    ? (parseFloat(productData.price) * (1 - productData.discount / 100)).toFixed(2)
    : productData.price

  return(
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Хлебные крошки */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Назад к товарам
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Изображение */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex items-center justify-center">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={productData.image} 
                  alt={productData.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/500x400?text=Нет+фото'
                  }}
                />
                {productData.discount > 0 && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-rose-500 text-white font-bold px-4 py-2 rounded-full shadow-lg text-lg">
                    -{productData.discount}%
                  </div>
                )}
              </div>
            </div>

            {/* Информация о товаре */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  Новинка
                </span>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                  {productData.title}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {productData.description}
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {discountedPrice} BYN
                  </span>
                  {productData.oldPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      {productData.oldPrice} BYN
                    </span>
                  )}
                </div>
                {productData.discount > 0 && (
                  <p className="text-green-600 font-medium">
                    Вы экономите {productData.oldPrice - discountedPrice} BYN
                  </p>
                )}
              </div>

              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-2xl hover:from-indigo-700 hover:to-purple-700 active:scale-95 transform transition-all duration-200 shadow-xl hover:shadow-2xl text-lg">
                Добавить в корзину
              </button>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <svg className="w-6 h-6 mx-auto mb-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-xs text-gray-600">Гарантия качества</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <svg className="w-6 h-6 mx-auto mb-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-gray-600">Быстрая доставка</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gray-50">
                  <svg className="w-6 h-6 mx-auto mb-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-xs text-gray-600">Защита покупки</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}