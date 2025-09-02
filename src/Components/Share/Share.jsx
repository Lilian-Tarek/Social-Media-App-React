import React from "react";
import { IoMdPhotos } from "react-icons/io";
import { IoMdPricetags } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { FaSmile } from "react-icons/fa";

import "./Share.css";
export default function Share() {
  return (
    <div className="share p-2">
      <div className="share-top d-flex align-items-center p-1">
        <img src="/Images/person/1.jpeg" className="rounded-circle me-3" />
        <input
          className=" fs-5 text-secondary p-0 m-0 border-0"
          placeholder="What is in your mind?"
        />
      </div>
      <hr className="bg-dark" />
      <div className="share-bottom d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center p-3">
            <div className="d-flex align-items-center p-0 col-lg-3 col-md-6 col-12 mt-lg-0 mt-3 justify-content-center justify-content-md-start ">
              <IoMdPhotos className="text-danger fs-3 me-2" />
              <p className="m-0 fw-medium">Photos or video</p>
            </div>
            <div className="d-flex align-items-center p-0 col-lg-3 col-md-6 col-12 mt-lg-0 mt-3 justify-content-center justify-content-md-start">
              <IoMdPricetags className="text-primary fs-3 me-2" />
              <p className="m-0 fw-medium">Tag</p>
            </div>
            <div className="d-flex align-items-center p-0 col-lg-3 col-md-6 col-12 mt-lg-0 mt-3 justify-content-center justify-content-md-start">
              <FaLocationDot className="text-success fs-3 me-2" />
              <p className="m-0 fw-medium">Location</p>
            </div>
            <div className="d-flex align-items-center p-0 col-lg-3 col-md-6 col-12 mt-lg-0 mt-3 justify-content-center justify-content-md-start">
              <FaSmile className="text-warning fs-3 me-2" />
              <p className="m-0 fw-medium">Feelings</p>
            </div>
            <div className="text-center">
              <button className="btn btn-success fw-bold col-4 my-4 text-center">
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
