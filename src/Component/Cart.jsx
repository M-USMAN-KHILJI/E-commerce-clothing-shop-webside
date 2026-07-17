import React from 'react'
import Navber from './Navber'

function Cart() {
    return (
        <>
            <Navber />
            <div style={{ padding: '50px', textAlign: 'center' }}>
                <h1>Your Cart 🛒</h1>
                <p>Items you have added to your cart will appear here.</p>
            </div>
        </>
    )
}

export default Cart
