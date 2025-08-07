import React from 'react';
import logoHeader from '../../assets/logos/logo-header.png';
import './Navbar.css';
import { Link } from 'react-router-dom';



function Navbar() {
    return (
        <div className='navbar'>
            <div className='container'>
                <div className='logo'>
                    <img src={logoHeader} alt="..." />
                </div>
                <div className='box2'>
                    <ul>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='shop'>Shop</Link></li>
                        <li><Link to='about'>About</Link></li>
                        <li><Link to=''>Contact</Link></li>
                        <li><Link to=''>FAQ</Link></li>
                    </ul>
                </div>
                <div className='box3'>
                    <h5>Login / Register</h5>

                </div>
            
            </div>
        
        </div>
    )
}

export default Navbar;
