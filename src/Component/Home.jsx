import React, { useState, useEffect } from 'react';
import '../Styles/home.css';
import Navber from './Navber';
import { useNavigate } from 'react-router-dom';
import clother from '../assets/colth.png';
import axios from 'axios';
import view from './View'





function Home() {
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

            <div className='home_container'>
                {/* ===== TOP SECTION: Categories + Hero ===== */}
                <div className='home_top_row'>

                    {/* LEFT SIDEBAR */}
                    <div className='left_sidebar'>
                        <div className='catalogues_main'>
                            <h5>Categories</h5>
                            <div className='catalogues_inner_main'>
                                <a onClick={() => navigate('/Man')}>
                                    <div className='men_clo'><span className='icon'>👕</span> Men</div>
                                </a>
                                <a onClick={() => navigate("/Women")}>
                                    <div className='men_clo'><span className='icon'>👗</span> Women</div>
                                </a>
                                <a onClick={() => navigate("/Kids")}>
                                    <div className='men_clo'><span className='icon'>🧒</span> Kids</div>
                                </a>
                                <a onClick={() => navigate("/Shoes")}>
                                    <div className='men_clo'><span className='icon'>👟</span> Shoes</div>
                                </a>
                                <a onClick={() => navigate("/kids")}>
                                    <div className='men_clo'><span className='icon'>👜</span> Accessories</div>
                                </a>
                                <a onClick={() => navigate("/kids")}>
                                    <div className='men_clo'><span className='icon'>❄️</span> Winter Collection</div>
                                </a>
                            </div>
                        </div>

                        <div className='special_offer_card'>
                            <div className='offer_icon'>🎁</div>
                            <h5>Special Offer!</h5>
                            <p>Get 20% off on your first order</p>
                            <button className='shop_now_btn' onClick={() => navigate("/Men")}>Shop Now</button>
                        </div>
                    </div>

                    {/* RIGHT HERO BANNER */}
                    <div className='hero_banner'>
                        <div className='hero_content'>
                            <div className='hero_image_side'>
                                <img src={clother} alt="Winter Collection" className='hero_img' />
                            </div>
                        </div>

                    </div>
                </div>

                {/* ===== FEATURES BAR ===== */}
                <div className='features_bar'>
                    <div className='feature_item'>
                        <div className='feature_icon'>🚚</div>
                        <div className='feature_text'>
                            <strong>Free Shipping</strong>
                            <span>On orders over $50</span>
                        </div>
                    </div>
                    <div className='feature_item'>
                        <div className='feature_icon'>↩️</div>
                        <div className='feature_text'>
                            <strong>Easy Returns</strong>
                            <span>30 days return policy</span>
                        </div>
                    </div>
                    <div className='feature_item'>
                        <div className='feature_icon'>🔒</div>
                        <div className='feature_text'>
                            <strong>Secure Payment</strong>
                            <span>100% secure payment</span>
                        </div>
                    </div>
                    <div className='feature_item'>
                        <div className='feature_icon'>🎧</div>
                        <div className='feature_text'>
                            <strong>24/7 Support</strong>
                            <span>We support online 24/7</span>
                        </div>
                    </div>
                </div>

                {/* ===== POPULAR ITEMS ===== */}
                <div className='popular_section'>
                    <div className='popular_header'>
                        <h3>Popular Items</h3>
                        <a className='view_all_link' onClick={() => navigate('/View')}>View All</a>
                    </div>

                    <div className='products_grid'>
                        {loading ? (
                            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#888', padding: '40px 0' }}>Loading products...</p>
                        ) : (
                            products.slice(0, 20).map((item) => (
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
                </div>

                {/* ===== BOTTOM FEATURES ===== */}
                <div className='bottom_features'>
                    <div className='bottom_feature_item'>
                        <div className='bottom_feature_icon'>✅</div>
                        <div className='bottom_feature_text'>
                            <strong>Quality Products</strong>
                            <span>Best quality products for you.</span>
                        </div>
                    </div>
                    <div className='bottom_feature_item'>
                        <div className='bottom_feature_icon'>💰</div>
                        <div className='bottom_feature_text'>
                            <strong>Affordable Prices</strong>
                            <span>Get the best deals at lowest prices.</span>
                        </div>
                    </div>
                    <div className='bottom_feature_item'>
                        <div className='bottom_feature_icon'>👗</div>
                        <div className='bottom_feature_text'>
                            <strong>Trendy Collections</strong>
                            <span>Stay styled with our trendy collections.</span>
                        </div>
                    </div>
                    <div className='bottom_feature_item'>
                        <div className='bottom_feature_icon'>🚀</div>
                        <div className='bottom_feature_text'>
                            <strong>Fast Delivery</strong>
                            <span>Get your order delivered fast and safe.</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
