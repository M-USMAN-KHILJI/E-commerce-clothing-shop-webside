import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext, ShopContext } from '../Api/Index';
import Navber from './Navber';
import '../Styles/prodect.css';

function Prodect() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const { addToCart, isInCart } = useContext(ShopContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
                setProduct(response.data);
                console.log(response.data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <>
                <Navber />
                <div className='prodect_container'>
                    <div className='prodect_loading'>
                        <div className='loading_spinner'></div>
                        <p>Loading product details...</p>
                    </div>
                </div>
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navber />
                <div className='prodect_container'>
                    <div className='prodect_not_found'>
                        <h2>Product not found</h2>
                        <button onClick={() => navigate('/home')} className='back_home_btn'>Back to Home</button>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navber />
            <div className='prodect_container'>
                {/* Back Button */}
                {/* <button className='back_btn' onClick={() => navigate('/home')}>
                    ← Back to Shop
                </button> */}

                <div className='prodect_detail_row'>
                    {/* LEFT: Product Images */}
                    <div className='prodect_images_section'>
                        <div className='prodect_main_image'>
                            <img
                                src={product.images?.[selectedImage] || product.images?.[0]}
                                alt={product.title}
                            />
                        </div>
                        <div className='prodect_thumbnails'>
                            {product.images?.map((img, index) => (
                                <div
                                    key={index}
                                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                                    onClick={() => setSelectedImage(index)}
                                >
                                    <img src={img} alt={`${product.title} ${index + 1}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Product Info */}
                    <div className='prodect_info_section'>
                        <span className='prodect_category'>{product.category?.name}</span>
                        <h1 className='prodect_title'>{product.title}</h1>

                        <div className='prodect_price_row'>
                            <span className='prodect_price'>${product.price}</span>
                        </div>

                        <p className='prodect_description'>{product.description}</p>

                        {/* Quantity Selector */}
                        <div className='quantity_section'>
                            <span className='quantity_label'>Quantity</span>
                            <div className='quantity_controls'>
                                <button
                                    className='qty_btn'
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                >−</button>
                                <span className='qty_value'>{quantity}</span>
                                <button
                                    className='qty_btn'
                                    onClick={() => setQuantity(quantity + 1)}
                                >+</button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className='prodect_actions'>
                            <button
                                className='add_cart_btn'
                                onClick={() => addToCart(product, quantity)}
                                disabled={isInCart(product.id)}
                                style={isInCart(product.id) ? { backgroundColor: '#4CAF50', color: 'white', cursor: 'not-allowed', borderColor: '#4CAF50' } : {}}
                            >
                                {isInCart(product.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                            </button>
                            <button className='buy_now_btn' onClick={() => navigate("/checkout")}>Buy Now</button>
                        </div>

                        {/* Features */}
                        <div className='prodect_features'>
                            <div className='prodect_feature'>
                                <span>🚚</span> Free Shipping
                            </div>
                            <div className='prodect_feature'>
                                <span>↩️</span> 30 Days Return
                            </div>
                            <div className='prodect_feature'>
                                <span>🔒</span> Secure Payment
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Prodect;