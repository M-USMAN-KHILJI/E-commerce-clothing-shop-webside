import React, { useState, useEffect } from 'react'
import Navber from './Navber'

function Profile() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [address, setAddress] = useState('')
    const [phone, setPhone] = useState('')

    useEffect(() => {
        // Load details from localStorage if available
        setName(localStorage.getItem('registeredFullName') || '')
        setEmail(localStorage.getItem('registeredEmail') || '')
        setAddress(localStorage.getItem('userAddress') || '')
        setPhone(localStorage.getItem('userPhone') || '')
    }, [])

    const handleSave = (e) => {
        e.preventDefault()
        localStorage.setItem('registeredFullName', name)
        localStorage.setItem('registeredEmail', email)
        localStorage.setItem('userAddress', address)
        localStorage.setItem('userPhone', phone)
        alert('Profile details saved successfully!')
    }

    return (
        <>
            <Navber />
            <div style={{ padding: '50px', maxWidth: '600px', margin: '0 auto' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Your Profile 👤</h1>
                <form onSubmit={handleSave}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Full Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} required />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} required />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Phone Number</label>
                        <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} placeholder="Enter phone number" />
                    </div>
                    <div style={{ marginBottom: '25px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Address</label>
                        <textarea value={address} onChange={e => setAddress(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '100px' }} placeholder="Enter delivery address"></textarea>
                    </div>
                    <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#5C3399', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>Save Details</button>
                </form>
            </div>
        </>
    )
}

export default Profile
