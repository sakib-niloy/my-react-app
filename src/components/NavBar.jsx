import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'
import '../cssFiles/navbar.css'
const NavBar = (props)=>{
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    return(
        <>
            <div className='nav-bar'>
                <img className='nav-logo' height='50' width='50' src={logo} alt="Logo" />
                <h3 className='nav-title'>Unknown app</h3>
                <Link className='nav-link' to='/news'>News</Link>
                <input className='nav-search' type='text' placeholder='search here'/>
                <h3 className='nav-user'>User name</h3>
                <div className='nav-actions'>
                    <button className='nav-button' onClick={()=>{window.location.href='/'}}>Logout</button>
                    <button className='nav-button' onClick={()=>{window.location.href='/login'}}>Login</button>
                </div>
            </div>
        </>
    )
}

export default NavBar