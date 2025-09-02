import React, {  useState } from 'react'
import { IoMdMore } from "react-icons/io";
import './Post.css'
export default function Post(props) {
  const [likes, setLikes] = useState(props.likes);
  const [isLiked, setisLiked] = useState(false);
  const likeHandler = () => {
    setLikes(isLiked ? likes - 1 : likes + 1);
    setisLiked(!isLiked);
  }
  return (
    <div className="Post my-3">
      <div className="Post-Wrapper p-3">
        <div className="post-top d-flex justify-content-between">
          <div className="top-left d-flex align-items-center gap-2">
            <img src={props.profpic} className="rounded-circle " />
            <h5 className="fw-bold p-0 m-0">{props.name}</h5>
            <span className="text-secondary">{props.date}</span>
          </div>
          <IoMdMore className="fs-3 mt-3" />
        </div>
        <div className="post-middle">
          <p className="fw-medium my-3">{props.desc}</p>
          <img src={props.photo} className="w-100" />
        </div>
        <div className="post-bottom my-2 d-flex align-items-center justify-content-between">
          <div className="post-bottom-left d-flex gap-1 align-items-center ">
            <img
              src="/Images/like.png"
              className="rounded-circle"
              onClick={likeHandler}
            />
            <img
              src="/Images/heart.png"
              className="rounded-circle"
              onClick={likeHandler}
            />
            <span className="fw-medium text-secondary">
              {likes} people like it
            </span>
          </div>
          <span className="fw-medium fs-5 text-secondary">
            {props.comments} comments
          </span>
        </div>
      </div>
    </div>
  );
}
