import React from 'react';
import imag from '../../assets/productsImages/tables/product13-2.jpg';
import imag2 from '../../assets/productsImages/tables/product13.jpg';
import './product.css';

function product() {
    return (
        <div className='product'>
            <div className='product-image'>
                {2 === 3 ? null : <p>Out Of Stock</p> }
                <img className='one' src={imag} alt='...' />
                <img className='two' src={imag2} alt='...' />
                {2 === 3 ? null : <button>Add To Cart</button>}
            </div>
            <div className='product-text'>
                <h4 className='title'>Office Table</h4>
                <p className='price'>$175.00</p>
            </div>
        </div>
    )
}

export default product;
