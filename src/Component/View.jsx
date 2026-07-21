import React, { useEffect, useState } from 'react'
import Navber from './Navber'

import { useNavigate } from 'react-router-dom';
import { useProducts, useContext, ShopContext } from "../Api/Index";


function View() {

    const navigate = useNavigate();
    const { products, loading } = useProducts();
    const { addToCart, toggleFavourite, isFavourite, isInCart } = useContext(ShopContext);


    return (
        <>
            <Navber />

            <div className='products_grid' style={{ marginTop: '50px' }}>
                {loading ? (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#888', padding: '40px 0' }}><div class="spinner-border" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div></p>
                ) : (
                    products.map((item) => (
                        <div className='product_card' key={item.id} onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>
                            <div className='product_image_wrapper'>
                                <img src={item.images?.[0]} alt={item.title} className='product_image' />
                                <button
                                    className='wishlist_btn'
                                    onClick={(e) => { e.stopPropagation(); toggleFavourite(item); }}
                                    style={{ color: isFavourite(item.id) ? '#e74c3c' : '#666' }}
                                >
                                    {isFavourite(item.id) ? '❤️' : '♡'}
                                </button>
                            </div>
                            <div className='product_info'>
                                <h4 className='product_name'>{item.title}</h4>
                                <p className='product_price'>${item.price}</p>
                                <div className='product_rating'>
                                    <span className='star'>⭐</span>
                                    <span className='rating_value'>{item.category?.name}</span>
                                </div>
                            </div>
                            <button
                                className='add_to_cart_btn'
                                onClick={(e) => { e.stopPropagation(); addToCart(item); }}
                                disabled={isInCart(item.id)}
                                style={isInCart(item.id) ? { backgroundColor: '#4CAF50', color: 'white', cursor: 'not-allowed' } : {}}
                            >
                                {isInCart(item.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                            </button>
                        </div>
                    ))
                )}
            </div>

        </>
    )
}

export default View