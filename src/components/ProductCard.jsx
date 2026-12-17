import useCartStore from '../store/useCartStore'

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart)

  return (
    <div className="border rounded-xl p-4 shadow-sm">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain"
      />

      <h2 className="font-bold mt-3">
        {product.title}
      </h2>

      <p className="text-blue-600 font-bold mt-2">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-blue-700"
      >
        В корзину
      </button>
    </div>
  )
}

export default ProductCard