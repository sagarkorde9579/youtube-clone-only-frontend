


import React from "react";
import { FaBars, FaBell, FaUserCircle, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        backgroundColor: "black", // background for navbar and padding
        padding: "0.5rem 1rem",    // keep some padding
      }}
    >
      <div className="container-fluid" style={{ backgroundColor: "black", padding: 0 }}>
        {/* Left: Hamburger + Logo */}
        <div className="d-flex align-items-center">
          <button className="btn btn-link text-white d-lg-none me-2 p-0">
            <FaBars size={20} />
          </button>
          <a className="navbar-brand fw-bold text-white m-0" href="#">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS12cuQlU2h6d0V-rLkxpSJSdBJ89ZO4uGTPA&s" width={"50px"}  alt="" />
            <span style={{ color: "red" }}>You</span>Tube
          </a>
        </div>

        {/* Center: Search bar */}
        <form
          className="d-flex mx-auto"
          style={{
            background: "black", // black background for input container
            maxWidth: "600px",
            width: "100%",
          }}
          role="search"
        >
          <input
            className="form-control search-input"
            type="search"
            placeholder="Search"
            aria-label="Search"
            style={{
              backgroundColor: "black", // input background black
              color: "white",            // text white
              border: "1px solid #444",  // optional border
            }}
          />
          <button
            className="btn btn-outline-secondary ms-2"
            type="submit"
            style={{
              backgroundColor: "#222", // button background dark
              color: "white",
              border: "1px solid #444",
            }}
          >
            <FaSearch />
          </button>
        </form>

        {/* Right: Icons */}
        <div className="d-flex align-items-center">
          <button className="btn btn-link text-primary me-3 p-0">
            <FaBell size={25} />
          </button>
          <button className="btn btn-link text-primary p-0">
            <FaUserCircle size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
