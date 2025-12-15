import { useState } from 'react'
import ProductApp from './ProductApp'
import { getProducts, addProduct } from "./API/ProductApi";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProductApp />
    </>
  )
}

export default App
