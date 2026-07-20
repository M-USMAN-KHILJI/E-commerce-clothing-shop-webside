// import React, { useState, useEffect } from 'react'
// import Navber from './Navber'
import { React, useState, useEffect, Navber } from '../Api/Index'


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
            <div className='divMain'>
                <h1 className='profile_head'  >Your Profile 👤</h1>
                <form onSubmit={handleSave}>
                    <div className='div1' >
                        <label className='label'>Full Name</label>
                        <input className='input' type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} required />
                    </div>
                    <div className='div1' >
                        <label className='label'>Email Address</label>
                        <input className='input' type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} required />
                    </div>
                    <div className='div1' >
                        <label className='label' >Phone Number</label>
                        <input className='input' type="tel" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} placeholder="Enter phone number" />
                    </div>
                    <div className='div2' >
                        <label className='label' >Address</label>
                        <textarea className='input' value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter delivery address"></textarea>
                    </div>
                    <button className='button' type="submit" >Save Details</button>
                </form>
            </div>
        </>
    )
}

export default Profile
