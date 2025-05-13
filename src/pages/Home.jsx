import { useState, useEffect, Fragment } from "react"
import Item from "../components/Item"





function Home({ dispatch }) {
  async function getItems() {
    /*const data = await fetch('https://fakestoreapi.in/api/products')*/
    const data = await fetch('https://dummyjson.com/products')

    const { products } = await data.json()
    setItems(products)

  }

  useEffect(() => {
    getItems()
  }, [])

  const [items, setItems] = useState([])



  return (
    <div className="homepage">
      <div className="homepage__hero">
        <div className="homepage__hero--message">
          <h2>Mejora tus <span>noches de cine</span></h2>
          <p>Televisores inteligentes con Alexa</p>
        </div>
      </div>


      <div className="homepage__products container">

        {items.map((it) => {
          return <Fragment key={it.id}>

            <Item it={it} dispatch={dispatch} />
          </Fragment>
        })}

      </div>









    </div>
  )
}

export default Home
