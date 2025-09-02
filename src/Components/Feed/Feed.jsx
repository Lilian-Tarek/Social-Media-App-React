import React from 'react'
import './Feed.css'
import "../Data";
import { Posts } from "../Data";
import { Users } from "../Data";
import Share from '../Share/Share'
import Post from '../Post/Post'
export default function Feed() {
  return (
    <div className="feed">
      <div className="feed-Wrapper p-3">
        <Share />
        {Posts.map((post) => {
          const user = Users.find((u) => u.id === post.userId);
          return (
            <Post
              date={post.date}
              likes={post.like}
              comments={post.comment}
              photo={post.photo}
              key={post.id}
              desc={post.desc}
              profpic={user.profilePicture}
              name={user.username}
            />
          );
        })}
      </div>
    </div>
  );
}
