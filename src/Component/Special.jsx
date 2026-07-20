import {
    React,
    useNavigate,
    Navber,
    useProducts,
    useContext,
    ShopContext
} from "../Api/Index";
import '../Styles/Special.css';

function Special() {
    const navigate = useNavigate();
    const { products, loading } = useProducts();
    const { addToCart, toggleFavourite, isFavourite, isInCart } = useContext(ShopContext);

    return (
        <>
            <Navber />
            <div className='special_container' style={{ marginTop: '20px' }}>
                <div className='special_header_banner'>
                    <div className='special_header_content' style={{ textAlign: 'center' }}>
                        <h1>Exclusive Deals! 🎁</h1>
                        <p>Enjoy a flat <strong>20% OFF</strong> on all items in this section.</p>
                        <div className='discount_badge'>Limited Time Offer</div>
                    </div>
                </div>

                <div className='products_grid' style={{ marginTop: '40px' }}>
                    {loading ? (
                        <div className='loading_spinner_container'>
                            <div className='loading_spinner'></div>
                            <p>Loading special offers...</p>
                        </div>
                    ) : (
                        products.map((item) => {
                            const originalPrice = item.price;
                            const discountedPrice = (originalPrice * 0.8).toFixed(2);

                            return (
                                <div className='product_card special_card' key={item.id} onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>
                                    <div className='discount_tag'>-20%</div>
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
                                        <div className='price_container'>
                                            <del><span className='original_price'>${originalPrice}</span></del>
                                            <br />
                                            <span className='discounted_price'>${discountedPrice}</span>
                                        </div>
                                        <div className='product_rating'>
                                            <span className='star'>⭐</span>
                                            <span className='rating_value'>{item.category?.name}</span>
                                        </div>
                                    </div>
                                    <button
                                        className='add_to_cart_btn special_add_btn'
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Passing the discounted product to the cart
                                            const discountedItem = { ...item, price: discountedPrice };
                                            addToCart(discountedItem);
                                        }}
                                        disabled={isInCart(item.id)}
                                        style={isInCart(item.id) ? { backgroundColor: '#4CAF50', color: 'white', cursor: 'not-allowed' } : {}}
                                    >
                                        {isInCart(item.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                                    </button>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </>
    );
}

export default Special;