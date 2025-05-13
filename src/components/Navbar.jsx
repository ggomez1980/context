
function Navbar({ items }) {

  const total = items.cart.reduce((total, num) => {
    console.log(num)
    return total + num.price
  }, 0)


  console.log(total)

  return (
    <div className="navbar">
      <div className="navbar__logo">
        <h1>Store</h1>
      </div>
      <ul className="navbar__menu">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <ul className="navbar__cart">
        <li className="navbar__cart--total">Items: {items.cart.reduce((acc, item) => acc + item.qty, 0)}</li>
        {
          items.cart.length < 1 ? '' : <li className="navbar__cart--list">
            <ul>
              {items.cart.map((e) => {
                /*console.log(e.title)*/
                return <li key={e.id}>
                  <p>{e.title?.split(' ').slice(0, 4).join(' ')}</p>
                  <div className="item__inf">
                    <img src={e.images[0]} alt="" />
                    <p>{e.price} x {e.qty}</p>
                    <p>${(e.price * e.qty).toFixed(2)}</p>
                  </div>
                </li>
              })}
            </ul>
            <div className="navbar__cart--list-total">
              <p>Total</p>
              <p>${(items.cart.reduce((acc, num) => acc + (num.price * num.qty), 0)).toFixed(2)}</p>
            </div>
          </li>
        }
      </ul>
    </div>
  )
}

export default Navbar
