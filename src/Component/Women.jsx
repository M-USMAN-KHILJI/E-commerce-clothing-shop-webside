import React, { useEffect, useState } from 'react'
import Navber from './Navber'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Women() {

    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://api.escuelajs.co/api/v1/products');
                setProducts(response.data);
                console.log(response.data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <>
            <Navber />

            <div className='products_grid' style={{ marginTop: '50px' }}>
                {loading ? (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#888', padding: '40px 0' }}>Loading products...</p>
                ) : (
                    products.map((item) => (
                        <div className='product_card' key={item.id} onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>
                            <div className='product_image_wrapper'>
                                <img src={item.images?.[0]} alt={item.title} className='product_image' />
                                <button className='wishlist_btn'>♡</button>
                            </div>
                            <div className='product_info'>
                                <h4 className='product_name'>{item.title}</h4>
                                <p className='product_price'>${item.price}</p>
                                <div className='product_rating'>
                                    <span className='star'>⭐</span>
                                    <span className='rating_value'>{item.category?.name}</span>
                                </div>
                            </div>
                            <button className='add_to_cart_btn'>
                                🛒 Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </>
    )
}

export default Women