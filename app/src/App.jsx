import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

function App() {
  return (
    <>
      <Header />
      <main>
        <Gallery />
        <ProductInfo />
        <Specs />
        <Reviews />
      </main>
    </>
  )
}

export default App
