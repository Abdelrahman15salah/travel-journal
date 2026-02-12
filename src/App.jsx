import Header from './components/Header.jsx'
import Travel from './components/Travel.jsx'
import data from './data.js'

function App() {
  const cards = data.map(item => {
    return (
      <Travel
        key={item.id}
        item={item}
      />
    )
  })

  return (
    <>
      <Header />
      <section className="container">
        {cards}
      </section>
    </>
  )
}

export default App 
