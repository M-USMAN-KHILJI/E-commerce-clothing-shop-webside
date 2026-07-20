import { ShopContext, useContext, useNavigate, Navber } from '../Api/Index'

function Favourites() {
    const { favourites, toggleFavourite, addToCart, isInCart } = useContext(ShopContext);
    const navigate = useNavigate();

    return (
        <>
            <Navber />
            <div className='favourites_container'>
                <div className='favourites_header'>
                    <h2>Your Favourites ❤️</h2>
                    <p>{favourites.length} items</p>
                </div>

                {favourites.length === 0 ? (
                    <div className='empty_favourites'>
                        <div className='empty_icon'>💔</div>
                        <h3>No favourites yet</h3>
                        <p>Save items you like to review them later.</p>
                        <button onClick={() => navigate('/home')} className='continue_shopping_btn'>
                            Explore Products
                        </button>
                    </div>
                ) : (
                    <div className='products_grid'>
                        {favourites.map((item) => (
                            <div className='product_card' key={item.id} onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>
                                <div className='product_image_wrapper'>
                                    <img src={item.images?.[0]} alt={item.title} className='product_image' />
                                    <button
                                        className='wishlist_btn'
                                        onClick={(e) => { e.stopPropagation(); toggleFavourite(item); }}
                                        style={{ color: '#e74c3c' }}
                                    >
                                        ❤️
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
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default Favourites;
