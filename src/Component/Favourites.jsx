import React from 'react'
import Navber from './Navber'

function Favourites() {
    return (
        <>
            <Navber />
            <div style={{ padding: '50px', textAlign: 'center' }}>
                <h1>Your Favourites ❤️</h1>
                <p>Items you have liked will be saved here.</p>
            </div>
        </>
    )
}

export default Favourites
