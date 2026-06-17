import React, { useEffect, useState } from 'react'
import { FaCogs, FaHeart, FaHome, FaShoppingCart, FaSignInAlt, FaSignOutAlt, FaUser, FaUserCircle } from 'react-icons/fa'
import { FaPlus, FaTruck, FaUserPlus, FaUserShield, FaUtensils } from 'react-icons/fa6'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const PublicLayout = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("userId"));
const [userName, setUserName] = useState(() => localStorage.getItem("userName") || "");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {

    const userId = localStorage.getItem("userId");
    const name = localStorage.getItem("userName");

    if (userId) {
      setIsLoggedIn(true);
      setUserName(name || "");
    } else {
      setIsLoggedIn(false);
      setUserName("");
    }

  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
    navigate("/login")

  }
  return (
    <div>

      {/* Navbar Start */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black">
        <div className="container">

          <Link className="navbar-brand d-flex align-items-center fw-bold" to="#">
            <FaUtensils className="me-1" />
            Food Ordering
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >

            <ul className="navbar-nav ms-auto align-items-center">

              <li className="nav-item mx-1">
                <Link className="nav-link d-flex align-items-center active" to="#">
                  <FaHome className="me-1" />
                  Home
                </Link>
              </li>

              <li className="nav-item mx-1">
                <Link className="nav-link d-flex align-items-center" to="#">
                  <FaUtensils className="me-1" />
                  Menu
                </Link>
              </li>

              <li className="nav-item mx-1">
                <Link className="nav-link d-flex align-items-center" to="#">
                  <FaTruck className="me-1" />
                  Track
                </Link>
              </li>
              {!isLoggedIn ? (
                <>

                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="#">
                      <FaUserPlus className="me-1" />
                      Register
                    </Link>
                  </li>

                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="#">
                      <FaSignInAlt className="me-1" />
                      Login
                    </Link>
                  </li>

                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="#">
                      <FaUserShield className="me-1" />
                      Admin
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="/my-orders">
                      <FaUserPlus className="me-1" />
                      MyOrders
                    </Link>
                  </li>

                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="#">
                      <FaShoppingCart className="me-1" />
                      Cart
                    </Link>
                  </li>

                  <li className="nav-item mx-1">
                    <Link className="nav-link d-flex align-items-center" to="#">
                      <FaHeart className="me-1" />
                      WishList
                    </Link>
                  </li>


                  <li className="nav-item dropdown ms-2 d-flex align-items-center">

                    <button
                      style={{
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '15px'
                      }}
                      className="btn btn-dark dropdown-toggle text-capitalize border-0"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <FaUserCircle className="me-1" />
                      {userName}
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark">

                      <li>
                        <Link className="dropdown-item" to="/profile">
                          <FaUser className="me-2" />
                          Profile
                        </Link>
                      </li>

                      <li>
                        <Link className="dropdown-item" to="/change-password">
                          <FaCogs className="me-2" />
                          setting
                        </Link>
                      </li>

                      <li>
                        <hr className="dropdown-divider" />
                      </li>

                      <li><button onClick={handleLogout} className="dropdown-item"> <FaSignOutAlt className="me-2" ></FaSignOutAlt>Logout</button></li>

                    </ul>

                  </li>


                </>

              )}


            </ul>

          </div>
        </div>
      </nav>
      {/* Navbar End */}


      {/* Page Content */}
      <div>
        {children}
      </div>


      {/* Footer Start */}
      <footer className=" text-black text-center p-3 mt-5">
        <div className="container">
          <p>
            &copy; 2025 Food Ordering System. All rights reserved
          </p>
        </div>
      </footer>
      {/* Footer End */}

    </div>
  )
}

export default PublicLayout