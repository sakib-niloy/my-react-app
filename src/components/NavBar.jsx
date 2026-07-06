import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'
import '../cssFiles/navbar.css'
const NavBar = (props)=>{
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    return(
        <>
            <div className='nav-bar'>
                <img height='50' width='50' src={logo} alt="Logo" />
                <h3>Unknown app</h3>
                <h3>search bar here</h3>
                <Link style={{ textDecoration: 'none' }} to='/news'>News</Link>
                <input type='text' placeholder='search here'/>
                <h3>User name</h3>
                <button onClick={()=>{window.location.href='/'}}>Logout</button> 
                <button onClick={()=>{window.location.href='/login'}}>Login</button>
            </div>
        </>
    )
}

export default NavBar