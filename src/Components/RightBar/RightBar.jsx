import React from 'react'
import './RightBar.css'
import { Users } from '../Data';
export default function RightBar() {
  return (
    <div className="rightbar p-3">
      <div className="birthday d-flex gap-1">
        <img src="/Images/gift.png" />
        <p className="text-secondary">
          <b className="text-dark">Pola Foster</b> and
          <b className="text-dark"> 3 other friends </b> have a birthday tody.
        </p>
      </div>
      <img className="ad w-100 my-2" src="/Images/ad.png" />
      <div className="online-friends">
        <h5 className="my-3">Online Friends</h5>
        {
          Users.map((user) => {
        return(
                <div className="friend d-flex align-items-center gap-2 my-3" key={user.id}>
          <div className=" position-relative">
            <img
              src={user.profilePicture}
              className="rounded-circle object-fit-cover w-100 h-100"
            />
          </div>
            <p className="fw-medium m-0 p-0">{user.username }</p>
        </div>)
          })
        }

  
      </div>
    </div>
  );
}
