import React from 'react'
import Logo from '../../../assets/images/logo.png'
import Banner from '../../../assets/images/header_banner.jpg'

function HeaderBanner() {
    return (
        <>
            <div className='body-container'>
                <div className="header-banner-section">
                    <div className="header-logo">
                        <img src={Logo} alt="" />
                    </div>
                    <div className="header-banner">
                        <img src={Banner} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default HeaderBanner