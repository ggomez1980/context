import { useState } from "react"


function Item({ it, dispatch }) {

  const [itemNum, setItemNum] = useState(1)

  function itemMinus() {
    if (itemNum < 2) return
    setItemNum(itemNum - 1)
  }


  function addItem(it) {
    dispatch({ type: 'ADD', payload: [it, itemNum] })
    dispatch({ type: 'MODAL', payload: it })
  }


  return (
    <div className="homepage__products--product">
      <div className="product__img">
        <img src={it?.images[0]} alt="" />
      </div>
      <div className="product__title">
        <h4>{it?.title.split(' ').slice(0, 5).join(' ')}</h4>
        <p>Price ${it.price}</p>
      </div>
      <div className="product__desc">
        <p>{it?.description.split(' ').slice(0, 15).join(' ')}</p>
      </div>

      <div className="product__action">
        <div className="product__action--input">
          <button className="btn__minus" onClick={itemMinus}>-</button>
          <input type="number" min="1" max="10" value={itemNum} />
          <button className="btn__plus" onClick={() => setItemNum(itemNum + 1)}>+</button>
        </div>
        <button className="btn__add" onClick={() => addItem(it)}>Add to Cart</button>
      </div>

    </div>
  )
}

export default Item
