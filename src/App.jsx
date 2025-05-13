import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import { useReducer } from "react"
import Modal from "./components/Modal"



const initialState = {
  cart: [],
  modal: false,
  itemAdded: []
}



const reducer = (state, action) => {
  /*console.log(action.payload)*/
  console.log(action.payload)
  switch (action.type) {
    case "ADD":
      if (state.cart.length < 1) {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload[0], qty: action.payload[1] }]
        }
      } else {
        const itemFound = state.cart.filter(el => el.title === action.payload[0].title)
        if (itemFound.length < 1) {
          return {
            ...state,
            cart: [...state.cart, { ...action.payload[0], qty: action.payload[1] }]
          }
        } else {
          const itemQtyPlus = state.cart.map(el => {
            if (el.title === action.payload[0].title) {
              return {
                ...el, qty: el.qty + action.payload[1]
              }
            } else {
              return el
            }
          })
          return {
            ...state,
            cart: [...itemQtyPlus]
          }
        }
      }
    case "MODAL":
      return {
        ...state,
        modal: !state.modal,
        itemAdded: [action.payload]
      }
    default:
      return state
  }
}



function App() {

  const [items, dispatch] = useReducer(reducer, initialState)
  function handleClose() {
    dispatch({ type: 'MODAL' })
  }

  return (
    <>
      <Navbar items={items} />
      <Home dispatch={dispatch} />

      <Modal isOpen={items.modal} onClose={handleClose} item={items.item}>
        <p>{items.itemAdded[0]?.title.split(' ').slice(0, 4).join(' ')} has been added to the cart</p>
        <img src={items.itemAdded[0]?.images[0]} alt="" />
        <div className="modal__action">
          <button><a href="#">Go to checkout</a></button>
          <button>Continue Shopping</button>
        </div>
      </Modal>
    </>
  )
}

export default App
