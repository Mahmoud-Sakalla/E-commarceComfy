import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css' ;

function Header() {
    return (
        <div className='header'>
            <div className='container'>
                <div className='header-text'>
                    <h5>UP TO 70% OFF</h5>
                    <h1>Ray Pendant Lamp Choose Your Comfort</h1>
                    <p><Link to="shop">Explore Now</Link></p>
                </div>           
            </div>
            <div className='points'>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>
    )
}

export default Header ;
