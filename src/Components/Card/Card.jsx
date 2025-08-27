import React, { useContext, useState } from 'react'
import { CartContext } from '../../Features/ContextProvider'
import CardProdcut from './CardProdcut'
import { items } from '../Alldata'
import '../Card/Card.css'
import Checkout from './Checkout'
const Card = () => {
    const { cart } = useContext(CartContext)

    const [showCheckout, setShowCheckout] = useState(false);

    if (showCheckout) {
        return <Checkout onRestart={() => setShowCheckout(false)} />;
    }
    return (
        <>
            <div className='card'>

                <div className="c-row">
                    <div className="c-one">
                        {(cart || []).map(p => (
                            <CardProdcut product={p} />
                        ))}
                    </div>

                    <div className="c-two">
                        <button onClick={() => setShowCheckout(true)}>Checkout</button>
                    </div>
                </div>

            </div>
        </>

    )
}

export default Card
