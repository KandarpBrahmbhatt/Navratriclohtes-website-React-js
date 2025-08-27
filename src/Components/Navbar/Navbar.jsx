import React from 'react'
import "./Navbar.css"
import { NavLink } from 'react-router-dom'
import { CartContext } from '../../Features/ContextProvider'
import { useContext } from 'react'
import { FaCartPlus } from "react-icons/fa6";

const Navbar = () => {
    const { cart } = useContext(CartContext)
    return (
        <div>
            <div className="navbar">
                <div className="logo">
                    <NavLink to="/"> 🪔 <span id='one'> Navratri cloths </span></NavLink>
                </div>

                <ul>
                    <NavLink to="/">Men</NavLink>
                    <NavLink to="/women">Women</NavLink>
                    <NavLink id="add-cart" to="/card"><FaCartPlus />{(cart || []).length}</NavLink>
                </ul>
            </div>
        </div>
    )
}

export default Navbar
