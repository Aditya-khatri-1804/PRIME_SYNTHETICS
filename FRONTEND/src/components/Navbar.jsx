// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";
// import logo from "../assets/logo.png";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target)
//       ) {
//         setDropdownOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const handleProductClick = (selectedCategory) => {
//     navigate("/products", { state: { selected: selectedCategory } });
//     setDropdownOpen(false);
//   };

//   // New handler for cart click
//   const handleCartClick = () => {
//     navigate("/productcart");
//   };

//   return (
//     <header>
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="logo">
//           <img src={logo} alt="Prime Synthetics Logo" />
//           <h2>𝐏𝐫𝐢𝐦𝐞 𝐒𝐲𝐧𝐭𝐡𝐞𝐭𝐢𝐜𝐬</h2>
//         </div>
//         <div className="contact">
//           <div>📞 +91 932-853-8214</div>
//           <div>✉ info@Primsynthetics.com</div>
//         </div>
//         <a href="#" className="btn-brochure" aria-label="Download Brochure">
//           📄 Brochure
//         </a>
//       </div>

//       {/* Bottom Navbar */}
//       <nav className="navbar" role="navigation" aria-label="Primary Navigation">
//         <Link to="/home" className="nav-link">
//           Home
//         </Link>

//         {/* Products Dropdown */}
//         <div
//           className="dropdown"
//           ref={dropdownRef}
//           onMouseEnter={() => setDropdownOpen(true)}
//           onMouseLeave={() => setDropdownOpen(false)}
//         >
//           <button
//             className="nav-link dropdown-toggle"
//             aria-haspopup="true"
//             aria-expanded={dropdownOpen}
//             onClick={() => setDropdownOpen((prev) => !prev)}
//             type="button"
//           >
//             Products
//           </button>

//           {dropdownOpen && (
//             <div className="dropdown-menu" role="menu">
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() => handleProductClick("Spun Bond Non Woven Fabrics")}
//               >
//                 Spun Bond Non Woven Fabrics
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() =>
//                   handleProductClick("Specially Treated Non Woven Fabrics")
//                 }
//               >
//                 Specially Treated Non Woven Fabrics
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() => handleProductClick("Non Woven Medical Disposable")}
//               >
//                 Non Woven Medical Disposable
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() =>
//                   handleProductClick("Non Woven Hygiene & Sanitary Products")
//                 }
//               >
//                 Non Woven Hygiene & Sanitary Products
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() => handleProductClick("Non Woven Garment Applications")}
//               >
//                 Non Woven Garment Applications
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() => handleProductClick("Non Woven Airline Applications")}
//               >
//                 Non Woven Airline Applications
//               </button>
//               <button
//                 type="button"
//                 className="dropdown-item"
//                 role="menuitem"
//                 onClick={() => handleProductClick("Non Woven Packaging Cover")}
//               >
//                 Non Woven Packaging Cover
//               </button>
//             </div>
//           )}

//         </div>

//         <Link to="/application" className="nav-link">
//           Application
//         </Link>
//         <Link to="/aboutus" className="nav-link">
//           About Us
//         </Link>
//         <Link to="/conus" className="nav-link">
//           Contact Us
//         </Link>
//         <Link to="/login" className="nav-link">
//           Log Out
//         </Link>

//         {/* Cart icon with click handler */}
//         <div
//           className="cart"
//           aria-label="Shopping cart with 0 items"
//           style={{ cursor: "pointer" }}
//           onClick={handleCartClick}
//         >
//           🛒 <span>0</span>
//         </div>
//       </nav>
//     </header>
//   );
// }
// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";
// import logo from "../assets/logo.png";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // login check
//   const dropdownRef = useRef(null);

//   // Check login status from localStorage on mount
//   useEffect(() => {
//     const loginStatus = localStorage.getItem("login") === "true";
//     setIsLoggedIn(loginStatus);
//   }, []);

//   // Close dropdown if clicked outside
//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleProductClick = (selectedCategory) => {
//     navigate("/products", { state: { selected: selectedCategory } });
//     setDropdownOpen(false);
//   };

//   const handleCartClick = () => {
//     navigate("/productcart");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("login");
//     setIsLoggedIn(false);
//     navigate("/login");
//   };

//   return (
//     <header>
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="logo">
//           <img src={logo} alt="Prime Synthetics Logo" />
//           <h2>𝐏𝐫𝐢𝐦𝐞 𝐒𝐲𝐧𝐭𝐡𝐞𝐭𝐢𝐜𝐬</h2>
//         </div>
//         <div className="contact">
//           <div>📞 +91 932-853-8214</div>
//           <div>✉ info@Primsynthetics.com</div>
//         </div>
//         <a href="#" className="btn-brochure" aria-label="Download Brochure">
//           📄 Brochure
//         </a>
//       </div>

//       {/* Bottom Navbar */}
//       {isLoggedIn && (
//         <nav className="navbar" role="navigation" aria-label="Primary Navigation">
//           <Link to="/home" className="nav-link">
//             Home
//           </Link>

//           {/* Products Dropdown */}
//           <div
//             className="dropdown"
//             ref={dropdownRef}
//             onMouseEnter={() => setDropdownOpen(true)}
//             onMouseLeave={() => setDropdownOpen(false)}
//           >
//             <button
//               className="nav-link dropdown-toggle"
//               aria-haspopup="true"
//               aria-expanded={dropdownOpen}
//               onClick={() => setDropdownOpen((prev) => !prev)}
//               type="button"
//             >
//               Products
//             </button>

//             {dropdownOpen && (
//               <div className="dropdown-menu" role="menu">
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() => handleProductClick("Spun Bond Non Woven Fabrics")}
//                 >
//                   Spun Bond Non Woven Fabrics
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() =>
//                     handleProductClick("Specially Treated Non Woven Fabrics")
//                   }
//                 >
//                   Specially Treated Non Woven Fabrics
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() => handleProductClick("Non Woven Medical Disposable")}
//                 >
//                   Non Woven Medical Disposable
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() =>
//                     handleProductClick("Non Woven Hygiene & Sanitary Products")
//                   }
//                 >
//                   Non Woven Hygiene & Sanitary Products
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() => handleProductClick("Non Woven Garment Applications")}
//                 >
//                   Non Woven Garment Applications
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() => handleProductClick("Non Woven Airline Applications")}
//                 >
//                   Non Woven Airline Applications
//                 </button>
//                 <button
//                   type="button"
//                   className="dropdown-item"
//                   role="menuitem"
//                   onClick={() => handleProductClick("Non Woven Packaging Cover")}
//                 >
//                   Non Woven Packaging Cover
//                 </button>
//               </div>
//             )}
//           </div>

//           <Link to="/application" className="nav-link">
//             Application
//           </Link>
//           <Link to="/aboutus" className="nav-link">
//             About Us
//           </Link>
//           <Link to="/conus" className="nav-link">
//             Contact Us
//           </Link>

//           {/* Replace Log Out Link with button to call handleLogout */}
//           <button className="nav-link" onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit', color: 'inherit' }}>
//             Log Out
//           </button>

//           {/* Cart icon with click handler */}
//           <div
//             className="cart"
//             aria-label="Shopping cart with 0 items"
//             style={{ cursor: "pointer" }}
//             onClick={handleCartClick}
//           >
//             🛒 <span>0</span>
//           </div>
//         </nav>
//       )}
//     </header>
//   );
// }
// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleProductClick = (category) => {
//     navigate("/products", { state: { selected: category } });
//     setDropdownOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("login");
//     navigate("/login");
//   };

//   const handleCartClick = () => {
//     navigate("/productcart");
//   };

//   return (
//     <nav style={styles.navbar}>
//       <div style={styles.navLeft}>
//         <div style={styles.navLink} onClick={() => navigate("/home")}>
//           Home
//         </div>

//         <div
//           style={styles.dropdown}
//           ref={dropdownRef}
//           onMouseEnter={() => setDropdownOpen(true)}
//           onMouseLeave={() => setDropdownOpen(false)}
//         >
//           <div style={styles.navLink}>Products</div>
//           {dropdownOpen && (
//             <div style={styles.dropdownMenu}>
//               {categories.map((cat) => (
//                 <div
//                   key={cat}
//                   style={styles.dropdownItem}
//                   onClick={() => handleProductClick(cat)}
//                 >
//                   {cat}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div style={styles.navLink} onClick={() => navigate("/aboutus")}>
//           About
//         </div>
//         <div style={styles.navLink} onClick={() => navigate("/contact")}>
//           Contact
//         </div>
//       </div>

//       <div style={styles.navRight}>
//         <div style={styles.navLink} onClick={handleCartClick}>
//           🛒 Cart <span style={styles.cartBadge}>0</span>
//         </div>
//         <div style={styles.navLink} onClick={handleLogout}>
//           🔒 Logout
//         </div>
//       </div>
//     </nav>
//   );
// }

// const categories = [
//   "Spun Bond Non Woven Fabrics",
//   "Specially Treated Non Woven Fabrics",
//   "Non Woven Medical Disposable",
//   "Non Woven Hygiene & Sanitary Products",
//   "Non Woven Garment Applications",
//   "Non Woven Airline Applications",
//   "Non Woven Packaging Cover"
// ];

// const styles = {
//   navbar: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     background: "#eee",
//     padding: "12px 24px",
//     position: "relative",
//     zIndex: 10
//   },
//   navLeft: {
//     display: "flex",
//     gap: "20px",
//     alignItems: "center"
//   },
//   navRight: {
//     display: "flex",
//     gap: "20px",
//     alignItems: "center"
//   },
//   navLink: {
//     cursor: "pointer",
//     padding: "6px 12px",
//     background: "#fff",
//     borderRadius: "4px",
//     fontWeight: "500"
//   },
//   dropdown: {
//     position: "relative"
//   },
//   dropdownMenu: {
//     position: "absolute",
//     top: "100%",
//     left: 0,
//     background: "#fff",
//     border: "1px solid #ccc",
//     minWidth: "260px",
//     zIndex: 1000,
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//   },
//   dropdownItem: {
//     padding: "10px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #f0f0f0"
//   },
//   cartBadge: {
//     backgroundColor: "#e74c3c",
//     color: "white",
//     padding: "2px 6px",
//     borderRadius: "50%",
//     fontSize: "12px",
//     marginLeft: "6px"
//   }
// };
// components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import EditProfile from "./EditProfile";

export default function Navbar() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Dropdown for profile edit form
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        profileRef.current && !profileRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProductClick = (category) => {
    navigate("/products", { state: { selected: category } });
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const handleCartClick = () => {
    navigate("/productcart");
  };

  return (
    <header>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <div style={styles.logoSection}>
          <img src={logo} alt="Prime Synthetics Logo" style={styles.logo} />
          <h2 style={styles.brandName}>𝐏𝐫𝐢𝐦𝐞 𝐒𝐲𝐧𝐭𝐡𝐞𝐭𝐢𝐜𝐬</h2>
        </div>

        <div style={styles.contactInfo}>
          <div>📞 +91 932-853-8214</div>
          <div>✉ info@Primsynthetics.com</div>
        </div>

        <a
          href="#"
          aria-label="Download Brochure"
          style={styles.brochureBtn}
          onClick={(e) => e.preventDefault()}
        >
          📄 Brochure
        </a>
      </div>

      {/* Bottom Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <div style={styles.navLink} onClick={() => navigate("/home")}>
            Home
          </div>

          <div
            style={styles.dropdown}
            ref={dropdownRef}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div style={styles.navLink}>Products ▾</div>
            {dropdownOpen && (
              <div style={styles.dropdownMenu}>
                {categories.map((cat) => (
                  <div
                    key={cat}
                    style={styles.dropdownItem}
                    onClick={() => handleProductClick(cat)}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={styles.navLink} onClick={() => navigate("/application")}>
            Application
          </div>
          <div style={styles.navLink} onClick={() => navigate("/aboutus")}>
            About Us
          </div>
          <div style={styles.navLink} onClick={() => navigate("/conus")}>
            Contact Us
          </div>
        </div>

        <div style={styles.navRight}>
          <div style={styles.navLink} onClick={handleLogout}>
            🔒 Log Out
          </div>
          <div style={styles.navLink} onClick={handleCartClick}>
            🛒 Cart <span style={styles.cartBadge}>0</span>
          </div>

          {/* Profile icon with dropdown */}
          <div ref={profileRef} style={{ position: "relative" }}>
            <div
              style={{ ...styles.navLink, fontSize: "20px", userSelect: "none" }}
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              aria-haspopup="true"
              aria-expanded={profileDropdownOpen}
              aria-label="User profile menu"
            >
              👤
            </div>

            {profileDropdownOpen && (
              <div style={styles.profileDropdown}>
                {/* EditProfile component rendered inside dropdown */}
                <EditProfile onClose={() => setProfileDropdownOpen(false)} />
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

const categories = [
  "Spun Bond Non Woven Fabrics",
  "Specially Treated Non Woven Fabrics",
  "Non Woven Medical Disposable",
  "Non Woven Hygiene & Sanitary Products",
  "Non Woven Garment Applications",
  "Non Woven Airline Applications",
  "Non Woven Packaging Cover",
];

const styles = {
  topBar: {
    backgroundColor: "#333",
    color: "wheat",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 40px",
    borderBottom: "1px solid #e0e0e0",
  },
  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logo: {
    height: "60px",
    width: "auto",
  },
  brandName: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
    letterSpacing: "2px",
  },
  contactInfo: {
    fontSize: "14px",
    lineHeight: 1.4,
    color: "floralwhite",
  },
  brochureBtn: {
    background: "linear-gradient(90deg, #66e0ff, #4da6ff)",
    color: "#fff",
    padding: "8px 18px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    userSelect: "none",
  },
  navbar: {
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 40px",
    borderBottom: "1px solid #e0e0e0",
    position: "relative",
    zIndex: 10,
  },
  navLeft: {
    display: "flex",
    gap: "30px",
    alignItems: "center",
  },
  navRight: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  navLink: {
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 500,
    padding: "10px",
    userSelect: "none",
    color: "#444",
    backgroundColor: "transparent",
    border: "none",
  },
  dropdown: {
    position: "relative",
  },
  dropdownMenu: {
    position: "absolute",
    top: "40px",
    left: 0,
    backgroundColor: "#fff",
    boxShadow:
      "0 2px 6px rgb(0 0 0 / 0.15), 0 0 10px rgb(0 0 0 / 0.1)",
    borderRadius: "6px",
    padding: "12px 10px",
    minWidth: "260px",
    zIndex: 100,
  },
  dropdownItem: {
    padding: "8px 12px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#333",
    borderRadius: "4px",
    marginBottom: "6px",
  },
  profileDropdown: {
    position: "absolute",
    top: "40px",
    right: 0,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    zIndex: 150,
  },
  cartBadge: {
    backgroundColor: "#f44336",
    color: "white",
    borderRadius: "50%",
    padding: "2px 8px",
    fontSize: "12px",
    marginLeft: "6px",
  },
};
