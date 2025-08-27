import React, { useContext } from 'react'
import { items } from '../Alldata'
import "../Men/Men.css"
import { Link } from 'react-router-dom'
import { CartContext } from '../../Features/ContextProvider'

import { FaStar } from "react-icons/fa";
const Men = () => {
    const { dispatch } = useContext(CartContext)
    return (
        <>
            <div className="box">
                <h2>Mens'clothes</h2>
                <div className="imges">
                    {items.map((prodct) => (
                        <div className='item'>
                            <Link to={`/newmen/${prodct.id}`} style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center"
                            }}>
                                <img src={prodct.imgSrc} alt="" /></Link>
                            <p>{prodct.name}</p>

                            <p>{prodct.price}</p>

                            <button onClick={() => dispatch({ type: 'Add', product: prodct })} >Add to card</button>
                            <button>Buy Now</button>
                        </div>
                    ))}
                </div>
            </div >
        </>
    )
}

export default Men
