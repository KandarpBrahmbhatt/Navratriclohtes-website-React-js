import React from 'react'
import { WomenItem } from '../Alldata'
import "../Women/Women.jsx"
import { Link } from 'react-router-dom'
import "../Women/Wpd.jsx"
import { useContext } from 'react'
import { CartContext } from '../../Features/ContextProvider'
const Women = () => {
    const { dispatch } = useContext(CartContext)
    return (
        <>
            <div className="box">
                <h2>Women's Clothes</h2>
                <div className="imges">
                    {WomenItem.map((prodct) => (
                        <div className='item'>
                            <Link to={`/women/${prodct.id}`} style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center"
                            }}>
                                <img src={prodct.imgSrc} alt="" /></Link>
                            <p>{prodct.name}</p>
                            <p>{prodct.price}</p>

                            <button onClick={() => dispatch({ type: 'Add', product: prodct })} >Add to card</button>
                        </div>
                    ))}
                </div>
            </div >
        </>
    )
}

export default Women
