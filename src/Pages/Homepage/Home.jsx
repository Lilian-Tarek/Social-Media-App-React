import React from 'react'
import './Home.css'
import Topbar from '../../Components/Topbar/Topbar'
import LeftBar from '../../Components/LeftBar/LeftBar'
import Feed from '../../Components/Feed/Feed';
import RightBar from '../../Components/RightBar/RightBar';
export default function Home() {
  return (
    <div>
      <Topbar />
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 d-lg-inline-block d-none p-0">
            <LeftBar />
          </div>
          <div className="col-lg-6 col-12 p-0">
            <Feed />
          </div>
          <div className="col-lg-3 d-lg-inline-block d-none p-0">
            <RightBar />
          </div>
        </div>
      </div>
    </div>
  );
}
