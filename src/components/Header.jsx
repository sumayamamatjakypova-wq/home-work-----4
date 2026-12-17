import useCartStore from '../store/useCartStore'

function Header() {
  const cart = useCartStore((state) => state.cart)

  return (
    <header className="bg-blue-600 text-white p-5">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          My Shop
        </h1>

        <p className="text-lg">
          Корзина: {cart.length}
        </p>
      </div>
    </header>
  )
}

export default Header