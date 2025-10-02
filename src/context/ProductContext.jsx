import { createContext, useContext, useState, useReducer } from "react";

const initialState = {
  cart: [],
  modal: false,
  itemAdded: []
}


const reducer = (state, action) => {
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



const ProductContext = createContext()

function ProductProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, initialState)

  function handleClose() {
    dispatch({ type: 'MODAL' })
  }


  return <ProductContext.Provider value={{
    items,
    dispatch,
    handleClose
  }}>
    {children}
  </ProductContext.Provider>
}


function useProduct() {
  const context = useContext(ProductContext)
  if (context === undefined) throw new Error('ProdcutContext was used outside of the ProductProvider')
  return context
}



export { ProductProvider, useProduct }
