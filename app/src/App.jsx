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
        {/* Galería e información, lado a lado en pantallas grandes */}
        <section
          id="producto"
          className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12"
        >
          <Gallery />
          <ProductInfo />
        </section>
        <Specs />
        <Reviews />
      </main>
    </>
  )
}

export default App
