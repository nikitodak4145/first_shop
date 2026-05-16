import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export default function AddProduct() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    oldPrice: '',
    discount: '',
    image: ''
  })

  const [products, setProducts] = useState([])
  const [showProducts, setShowProducts] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await fetch("https://69f2147bb15130b9735280c3.mockapi.io/products")
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Ошибка загрузки товаров:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const newProduct = {
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
      discount: formData.discount ? Number(formData.discount) : 0,
      image: formData.image
    }

    console.log('🛋️ НОВЫЙ ТОВАР ДОБАВЛЕН:', newProduct)

    try {
      const response = await fetch("https://69f2147bb15130b9735280c3.mockapi.io/products", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      })
      
      if (response.ok) {
        await fetchProducts()
        clearForm()
      }
    } catch (error) {
      console.error('Ошибка при добавлении товара:', error)
    }
  }

  const clearForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      oldPrice: '',
      discount: '',
      image: ''
    })
  }

  const deleteProduct = async (id) => {
    try {
      await fetch(`https://69f2147bb15130b9735280c3.mockapi.io/products/${id}`, {
        method: 'DELETE'
      })
      await fetchProducts()
    } catch (error) {
      console.error('Ошибка при удалении товара:', error)
    }
  }

  const discountedPrice = formData.discount && formData.price
    ? (parseFloat(formData.price) * (1 - formData.discount / 100)).toFixed(2)
    : formData.price

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Админ-панель</h1>
            <p className="mt-2 text-gray-300">Управление товарами магазина</p>
          </div>
          <Link 
            to="/" 
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all font-medium border border-white/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Назад в магазин
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Форма добавления */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6">Добавить новый товар</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Название товара</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Например: Диван Комфорт"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Описание</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Краткое описание товара"
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Цена (BYN)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Старая цена</label>
                  <input
                    type="number"
                    name="oldPrice"
                    value={formData.oldPrice}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Скидка (%)</label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Ссылка на фото</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 active:scale-95 transition-all shadow-lg"
                >
                  + Добавить товар
                </button>
                <button
                  type="button"
                  onClick={clearForm}
                  className="px-6 py-3 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 active:scale-95 transition-all border border-white/20"
                >
                  Очистить
                </button>
              </div>
            </form>
          </div>

          {/* Превью карточки */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-6">Предпросмотр</h2>
            <div className="max-w-xs mx-auto bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md">
              <div className="relative overflow-hidden h-60">
                {formData.image ? (
                  <img src={formData.image} alt="Превью" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">Нет изображения</span>
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs px-3 py-1 rounded-full">New</span>
                {formData.discount > 0 && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">-{formData.discount}%</span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{formData.title || 'Название товара'}</h3>
                <p className="text-gray-600 text-sm mb-4">{formData.description || 'Описание товара'}</p>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">{discountedPrice || '0'} BYN</span>
                    {formData.oldPrice && (
                      <span className="text-sm text-gray-400 line-through">{formData.oldPrice} BYN</span>
                    )}
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl">Купить</button>
              </div>
            </div>
          </div>
        </div>

        {/* Список товаров */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">
              Все товары ({products.length})
            </h2>
            <button
              onClick={() => setShowProducts(!showProducts)}
              className="px-4 py-2 bg-white/10 text-white hover:bg-white/20 rounded-xl font-medium transition-all border border-white/20"
            >
              {showProducts ? 'Скрыть список' : 'Показать список'}
            </button>
          </div>

          {loading && (
            <div className="text-center py-8">
              <p className="text-gray-300">Загрузка товаров...</p>
            </div>
          )}

          {showProducts && !loading && (
            <div className="space-y-3">
              {products.map(product => (
                <div 
                  key={product.id}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/30 transition-all"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{product.title}</h3>
                    <p className="text-sm text-gray-400 truncate">{product.description}</p>
                  </div>
                  
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-white">{product.price} BYN</div>
                    {product.oldPrice && (
                      <div className="text-sm text-gray-400 line-through">{product.oldPrice} BYN</div>
                    )}
                  </div>
                  
                  {product.discount > 0 && (
                    <div className="bg-red-500/20 text-red-300 px-2 py-1 rounded-lg text-sm font-medium">
                      -{product.discount}%
                    </div>
                  )}
                  
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}