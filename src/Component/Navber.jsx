import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/Navber.css'
import Home from './Home'


function Navber() {
    const navigate = useNavigate()

    return (
        <>

            <div className='main'>

                <nav class="navbar navbar-expand-lg bg-body-tertiary">
                    <div class="container-fluid">
                        <a class="navbar-brand" href="#"> 👚 StyleUP </a>
                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div class="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                <li class="nav-item">
                                    <a class="nav-link active" aria-current="page" onClick={() => navigate('/home')}>Home</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => navigate('/Man')}>Man</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => navigate('/Women')} >
                                        Woman
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => navigate('/Kids')} >kids</a>
                                </li>

                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => navigate('/Shore')} >Shore</a>
                                </li>

                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => navigate('/Kids')} >Collection</a>
                                </li>

                            </ul>
                            <form class="d-flex search_box" role="search" style={{ marginRight: '50px' }}>
                                <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            </form>
                            <div className="nav-icons d-flex align-items-center">
                                <span
                                    className="nav-icon icon"
                                    style={{ fontSize: '20px', cursor: 'pointer', marginRight: '50px' }}
                                    onClick={() => navigate('/favourites')}
                                    title="Favourites"
                                >❤️</span>
                                <span
                                    className="nav-icon icon"
                                    style={{ fontSize: '20px', cursor: 'pointer', marginRight: '50px' }}
                                    onClick={() => navigate('/cart')}
                                    title="Cart"
                                >🛒</span>
                                <span
                                    className="nav-icon profile-icon icon"
                                    style={{ fontSize: '20px', cursor: 'pointer' }}
                                    onClick={() => navigate('/profile')}
                                    title="Profile"
                                >👤</span>
                            </div>
                        </div>
                    </div>
                </nav>

            </div>


        </>
    )
}

export default Navber