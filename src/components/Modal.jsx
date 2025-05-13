import React from 'react'
function Modal({ isOpen, onClose, children }) {


  if (!isOpen) return null

  return (
    <div className="modal" >
      <div className="modal__message" onClick={onClose}>
        {children}
      </div>
    </div>
  )
}

export default Modal
