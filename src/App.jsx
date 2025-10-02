import Navbar from "./components/Navbar"
import Home from "./pages/Home"

import Modal from "./components/Modal"
import { useProduct } from "./context/ProductContext"





function App() {


  const { items, handleClose } = useProduct()

  return (
    <>

      <Navbar />
      <Home />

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
