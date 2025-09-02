import React from 'react'
import { IoPersonAddSharp } from "react-icons/io5";
import { IoChatbubblesOutline } from "react-icons/io5";
import { IoIosNotifications } from "react-icons/io";
import './Topbar.css'
export default function Topbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark ">
      <div className="container-fluid text-white align-items-center">
        <a className="navbar-brand text-white fw-bold fs-3" href="#">
          Social-App
        </a>
        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse row flex-md-row flex-column bg-primary px-3"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto  mb-2 mb-lg-0 align-items-center col-lg-8 col-12 d-flex  justify-content-center fw-bold gap-1  mt-lg-0 mt-3 p-0">
            <div className="search-form position-relative w-100 d-flex justify-content-end">
              <form className="w-100">
                <input
                  placeholder="Search for friend ,post or video"
                  className=" py-1 border-0 ps-5 w-100"
                />
              </form>
            </div>
            <li className="nav-item ">
              <a className="nav-link active" aria-current="page" href="#">
                Homepage
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                Timeline
              </a>
            </li>
          </ul>
          <div className="icons d-flex col-lg-3 col-12 justify-content-lg-end gap-3 justify-content-center w-100">
            <div className="icon position-relative">
              <IoPersonAddSharp className="fs-4" />
              <span className="topbar-icon-badge position-absolute bg-danger  rounded-circle py-1 px-2">
                1
              </span>
            </div>
            <div className="icon position-relative">
              <IoChatbubblesOutline className="fs-4" />
              <span className="topbar-icon-badge position-absolute bg-danger  rounded-circle py-1 px-2">
                3
              </span>
            </div>
            <div className="icon position-relative">
              <IoIosNotifications className="fs-4" />
              <span className="topbar-icon-badge position-absolute bg-danger  rounded-circle py-1 px-2">
                5
              </span>
            </div>
          </div>
          <div className="profile-pic  col-lg-1 col-12 d-flex justify-content-lg-end justify-content-center">
            <img
              src="/Images/person/1.jpeg"
              className="rounded-circle my-lg-0 mt-2"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
