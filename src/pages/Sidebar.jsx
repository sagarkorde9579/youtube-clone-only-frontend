import React from "react";
import { FaHome, FaFire, FaYoutube, FaFilm, FaHistory, FaRegThumbsUp, FaCog } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div
      className="d-flex flex-column vh-100 p-3"
      style={{ width: "250px", backgroundColor: "black" }} // dark gray background
    >
      {/* Sidebar Menu */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <a
            href="#"
            className="nav-link d-flex align-items-center text-white"
            style={{ color: "white" }}
          >
            <FaHome className="me-2" /> Home
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaFire className="me-2" /> Trending
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaYoutube className="me-2" /> Subscriptions
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaFilm className="me-2" /> Library
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaHistory className="me-2" /> History
          </a>
        </li>
        <li className="nav-item mb-2">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaRegThumbsUp className="me-2" /> Liked Videos
          </a>
        </li>
        <li className="nav-item mt-3">
          <a href="#" className="nav-link d-flex align-items-center text-white">
            <FaCog className="me-2" /> Settings
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
