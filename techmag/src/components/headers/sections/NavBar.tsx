import React from 'react'

function NavBar() {
  return (
    <>
        <nav className="header-navbar-section">
            <div className="body-container">
                <div className="header-navbar">
                    <div className="header-menu">
                        <ul className='header-menu-all'>
                            <li>Home</li>
                            <li>Pages</li>
                            <li>Topics</li>
                            <li>Technology</li>
                            <li>Jobs</li>
                            <li>Reviews</li>
                            <li>Forums</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div className="header-search">
                        <a href="#">Q</a>
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}

export default NavBar