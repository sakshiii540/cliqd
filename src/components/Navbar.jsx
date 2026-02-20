import React from 'react'
import  './Navbar.css'
import logo from '../assets/logo.png'
const Navbar = () => {
  return (
   <nav className='container'>
    <img src = {logo} alt = "" className = "logo"/>
    <ul>
        <li>Account</li>
        <li>More</li>
        <li>Cart</li>
    </ul>
   </nav>
  )
}

export default Navbar
