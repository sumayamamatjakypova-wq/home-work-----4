 import useCartStore from '../store/useCartStore'

function Cart() {
  const cart = useCartStore((state) => state.cart)

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">
        Моя корзина
      </h2>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        cart.map((product, index) => (
          <div key={index} className="border p-3 rounded-lg mb-3">
            <p>{product.title}</p>
            <p className="text-blue-600">${product.price}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default Cart