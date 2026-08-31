import React from "react";

export const Testimonials = (props) => {
  const data = props.data;
  return (
    <div id="cctv-networking">
      <div className="container">
        <div className="section-title text-center">
          <h2>CCTV &amp; Networking</h2>
          <p>{data ? data.intro : "loading..."}</p>
        </div>

        {/* CCTV */}
        <div className="row" style={{ marginBottom: "30px" }}>
          <div className="col-md-12 text-center">
            <h3 style={{ marginBottom: "20px" }}>
              <i className="fa fa-video-camera" style={{ marginRight: "8px" }}></i>
              CCTV Installation
            </h3>
          </div>
          {data && data.cctv
            ? data.cctv.map((d, i) => (
                <div key={`cctv-${i}`} className="col-md-3 col-sm-6 text-center">
                  <i className={d.icon} style={{ fontSize: "32px", color: "#5ca9fb", marginBottom: "10px" }}></i>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </div>
              ))
            : "loading"}
        </div>

        {/* Networking */}
        <div className="row">
          <div className="col-md-12 text-center">
            <h3 style={{ marginBottom: "20px" }}>
              <i className="fa fa-plug" style={{ marginRight: "8px" }}></i>
              Data &amp; Voice Networking
            </h3>
          </div>
          {data && data.networking
            ? data.networking.map((d, i) => (
                <div key={`net-${i}`} className="col-md-3 col-sm-6 text-center">
                  <i className={d.icon} style={{ fontSize: "32px", color: "#5ca9fb", marginBottom: "10px" }}></i>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
