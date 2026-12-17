import { useQuery } from '@tanstack/react-query'
import ProductCard from './ProductCard'

function ProductList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await fetch('https://dummyjson.com/products')

      if (!response.ok) {
        throw new Error('Ошибка загрузки')
      }

      return response.json()
    },
  })

  if (isLoading) {
    return <p className="text-center mt-10">Загрузка...</p>
  }

  if (isError) {
    return <p className="text-center text-red-500 mt-10">
      Ошибка загрузки товаров
    </p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 max-w-6xl mx-auto">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductList