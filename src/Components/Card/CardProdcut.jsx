import React from 'react'
import '../Card/CardProduct.css'
import { useContext } from 'react'
import { CartContext } from '../../Features/ContextProvider'

const CardProdcut = ({ product }) => {
    const { cart, dispatch } = useContext(CartContext)

    const increase = (id) => {
        dispatch({ type: "Increase", id })
    }

    const Decrease = (id) => {
        dispatch({ type: "Decrease", id })
    }

    return (
        <div className='card-product'>
            <img src={product.imgSrc} alt="" />

            <div className="detail">
                <h4>{product.name}</h4>
                <h5>{product.price}</h5>

                <div className="card-buttons">
                    <button onClick={() => Decrease(product.id)}><b>-</b></button>
                    <button>{product.quantity}</button>
                    <button onClick={() => increase(product.id)}><b>+</b></button>
                </div>



                <button onClick={() => dispatch({ type: "Remove", id: product.id })}>Remove</button>
            </div>
        </div>
    )
}

export default CardProdcut
