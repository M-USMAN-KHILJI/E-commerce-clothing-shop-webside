import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navber from './Navber';
import { ShopContext } from '../Context/ShopContext';
import '../Styles/Checkout.css';

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, getCartTotal, getCartCount, clearCart } = useContext(ShopContext);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [orderPlaced, setOrderPlaced] = useState(false);

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        if (!paymentMethod) {
            alert('Please select a payment method!');
            return;
        }
        // Show the order placed animation
        setOrderPlaced(true);
        // Clear the cart after a short delay
        setTimeout(() => {
            clearCart();
        }, 1000);
    };

    const handleGoHome = () => {
        navigate('/home');
    };

    // If cart is empty and no order was placed, redirect
    if (cartItems.length === 0 && !orderPlaced) {
        return (
            <>
                <Navber />
                <div className='checkout_container'>
                    <div className='empty_checkout'>
                        <div className='empty_icon'>🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some items before checking out.</p>
                        <button onClick={() => navigate('/home')} className='go_home_btn'>
                            Go Shopping
                        </button>
                    </div>
                </div>
            </>
        );
    }

    // Order Placed Success Screen
    if (orderPlaced) {
        return (
            <>
                <Navber />
                <div className='checkout_container'>
                    <div className='order_success_overlay'>
                        <div className='order_success_card'>
                            <div className='success_checkmark'>
                                <div className='check_icon'>
                                    <span className='icon_line line_tip'></span>
                                    <span className='icon_line line_long'></span>
                                    <div className='icon_circle'></div>
                                    <div className='icon_fix'></div>
                                </div>
                            </div>
                            <h2 className='success_title'>Order Placed Successfully!</h2>
                            <p className='success_message'>
                                Thank you, <strong>{fullName}</strong>! Your order has been confirmed.
                            </p>
                            <div className='success_details'>
                                <div className='detail_row'>
                                    <span>📧</span>
                                    <span>{email}</span>
                                </div>
                                <div className='detail_row'>
                                    <span>📱</span>
                                    <span>{phone}</span>
                                </div>
                                <div className='detail_row'>
                                    <span>📍</span>
                                    <span>{address}</span>
                                </div>
                                <div className='detail_row'>
                                    <span>💳</span>
                                    <span>{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</span>
                                </div>
                            </div>
                            <div className='confetti_container'>
                                <div className='confetti c1'></div>
                                <div className='confetti c2'></div>
                                <div className='confetti c3'></div>
                                <div className='confetti c4'></div>
                                <div className='confetti c5'></div>
                                <div className='confetti c6'></div>
                                <div className='confetti c7'></div>
                                <div className='confetti c8'></div>
                                <div className='confetti c9'></div>
                                <div className='confetti c10'></div>
                                <div className='confetti c11'></div>
                                <div className='confetti c12'></div>
                            </div>
                            <button className='go_home_btn' onClick={handleGoHome}>
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // Main Checkout Form
    return (
        <>
            <Navber />
            <div className='checkout_container'>
                <div className='checkout_content'>
                    {/* Left: Form */}
                    <div className='checkout_form_section'>
                        <h2 className='checkout_title'>Checkout</h2>
                        <p className='checkout_subtitle'>Complete your order by filling in the details below.</p>

                        <form onSubmit={handlePlaceOrder}>
                            <div className='form_group'>
                                <label htmlFor='fullName'>Full Name</label>
                                <input
                                    id='fullName'
                                    type='text'
                                    placeholder='Enter your full name'
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className='form_group'>
                                <label htmlFor='email'>Email Address</label>
                                <input
                                    id='email'
                                    type='email'
                                    placeholder='Enter your email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className='form_group'>
                                <label htmlFor='phone'>Phone Number</label>
                                <input
                                    id='phone'
                                    type='tel'
                                    placeholder='Enter your phone number'
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>

                            <div className='form_group'>
                                <label htmlFor='address'>Delivery Address</label>
                                <textarea
                                    id='address'
                                    placeholder='Enter your full delivery address'
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    required
                                    rows='3'
                                ></textarea>
                            </div>

                            {/* Payment Method */}
                            <div className='payment_section'>
                                <h3>Payment Method</h3>
                                <div className='payment_options'>
                                    <label
                                        className={`payment_option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                                        htmlFor='cod'
                                    >
                                        <input
                                            type='radio'
                                            id='cod'
                                            name='payment'
                                            value='cod'
                                            checked={paymentMethod === 'cod'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <div className='payment_icon'>🏠</div>
                                        <div className='payment_text'>
                                            <strong>Cash on Delivery</strong>
                                            <span>Pay when you receive your order</span>
                                        </div>
                                    </label>

                                    <label
                                        className={`payment_option ${paymentMethod === 'online' ? 'selected' : ''}`}
                                        htmlFor='online'
                                    >
                                        <input
                                            type='radio'
                                            id='online'
                                            name='payment'
                                            value='online'
                                            checked={paymentMethod === 'online'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <div className='payment_icon'>💳</div>
                                        <div className='payment_text'>
                                            <strong>Pay Online</strong>
                                            <span>Credit / Debit card or digital wallet</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <button type='submit' className='place_order_btn'>
                                Place Order
                            </button>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className='checkout_summary_section'>
                        <h3>Your Order</h3>
                        <div className='checkout_items'>
                            {cartItems.map((item) => (
                                <div className='checkout_item' key={item.id}>
                                    <img src={item.images?.[0]} alt={item.title} />
                                    <div className='checkout_item_info'>
                                        <p className='checkout_item_name'>{item.title}</p>
                                        <span className='checkout_item_qty'>Qty: {item.quantity}</span>
                                    </div>
                                    <span className='checkout_item_price'>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className='checkout_summary_divider'></div>
                        <div className='checkout_total_row'>
                            <span>Items ({getCartCount()})</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className='checkout_total_row'>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className='checkout_summary_divider'></div>
                        <div className='checkout_total_row grand_total'>
                            <span>Total</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Checkout;
