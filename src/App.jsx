import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <h2 className="text-3xl font-bold text-center mt-8">
        Наши товары
      </h2>
      <ProductList />
      <Cart />
    </div>
  )
}

export default App