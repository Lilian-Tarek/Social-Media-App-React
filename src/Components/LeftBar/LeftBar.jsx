import React from "react";
import "./LeftBar.css";
import { MdOutlineRssFeed } from "react-icons/md";
import { CiChat1 } from "react-icons/ci";
import { MdGroups } from "react-icons/md";
import { PiVideoFill } from "react-icons/pi";
import { FaBookmark, FaRegQuestionCircle } from "react-icons/fa";
import { PiBagSimpleFill } from "react-icons/pi";
import { FaCalendarAlt } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import '../Data'
import { Users } from "../Data";
export default function LeftBar() {
  const items = [
    { icon: <MdOutlineRssFeed className="me-4 fs-3" />, label: "Feed" },
    { icon: <MdGroups className="me-4 fs-3" />, label: "Chats" },
    { icon: <CiChat1 className="me-4 fs-3" />, label: "Groups" },
    { icon: <PiVideoFill className="me-4 fs-3" />, label: "Videos" },
    { icon: <FaBookmark className="me-4 fs-3" />, label: "Bookmarks" },
    { icon: <FaRegQuestionCircle className="me-4 fs-3" />, label: "Questions" },
     { icon: <PiBagSimpleFill className="me-4 fs-3" />, label: "Jobs" },
      { icon: <FaCalendarAlt className="me-4 fs-3" />, label: "Events" },
       { icon: <FaGraduationCap className="me-4 fs-3" />, label: "Courses" }
  ];
  // const friends = [
  //   {
  //     friend: (
  //       <img src="/Images/person/1.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "Lilian Tarek "
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/2.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/3.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "Masha Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/4.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "Monica Medhat"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/5.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/6.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/7.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/8.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/9.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/10.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   },
  //   {
  //     friend: (
  //       <img src="/Images/person/2.jpeg" className="rounded-circle me-4" />
  //     ),
  //     name: "John Doe"
  //   }
  // ];
  return (
    <div className="leftBar p-3">
      <div className="leftBar-Wrapper">
        {items.map((item, index) => (
          <div
            key={index}
            className="leftBar-icon d-flex align-items-center mb-4"
          >
            {item.icon}
            <h5 className="m-0">{item.label}</h5>
          </div>
        ))}
        <button className="fw-medium py-1 px-3 border-0 ">Show More</button>
        <hr className="bg-dark" />
        <div className="leftBar-friends">
          {Users.map((friend, index) => (
            <div
              key={index}
              className="leftBar-icon d-flex align-items-center mb-4"
            >
              <img src={friend.profilePicture} className="rounded-circle object-fit-cover me-3"/>
              <h5 className="m-0">{friend.username}</h5>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
