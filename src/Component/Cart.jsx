import { ShopContext, useContext, useNavigate, Navber } from '../Api/Index'

function Cart() {
    const { cartItems, removeFromCart, updateCartQuantity, getCartTotal, getCartCount } = useContext(ShopContext);
    const navigate = useNavigate();

    return (
        <>
            <Navber />
            <div className='cart_container'>
                <div className='cart_header'>
                    <h2>Shopping Cart 🛒</h2>
                    <p>{getCartCount()} items in your cart</p>
                </div>

                {cartItems.length === 0 ? (
                    <div className='empty_cart'>
                        <div className='empty_icon'>🛍️</div>
                        <h3>Your cart is empty</h3>
                        <p>Looks like you haven't added anything to your cart yet.</p>
                        <button onClick={() => navigate('/home')} className='continue_shopping_btn'>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className='cart_content'>
                        <div className='cart_items_list'>
                            {cartItems.map((item) => (
                                <div className='cart_item' key={item.id}>
                                    <div className='cart_item_image' onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>
                                        <img src={item.images?.[0]} alt={item.title} />
                                    </div>
                                    <div className='cart_item_details'>
                                        <div className='cart_item_header'>
                                            <h4 onClick={() => navigate(`/prodect/${item.id}`)} style={{ cursor: 'pointer' }}>{item.title}</h4>
                                            <button
                                                className='remove_item_btn'
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <span className='cart_item_category'>{item.category?.name}</span>

                                        <div className='cart_item_bottom'>
                                            <div className='quantity_controls'>
                                                <button
                                                    className='qty_btn'
                                                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                                >−</button>
                                                <span className='qty_value'>{item.quantity}</span>
                                                <button
                                                    className='qty_btn'
                                                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                                >+</button>
                                            </div>
                                            <span className='cart_item_price'>${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='cart_summary'>
                            <h3>Order Summary</h3>
                            <div className='summary_row'>
                                <span>Subtotal</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className='summary_row'>
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className='summary_row'>
                                <span>Tax</span>
                                <span>$0.00</span>
                            </div>
                            <div className='summary_divider'></div>
                            <div className='summary_row total'>
                                <span>Total</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <button className='checkout_btn' onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                            <button className='continue_shopping_link' onClick={() => navigate('/home')}>
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Cart;
