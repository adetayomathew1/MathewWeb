import React from "react";

export const Header = (props) => {
  return (
    <header id="header">
      <div className="intro">
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-8 col-md-offset-2 intro-text">
                <h1>
                  {props.data ? props.data.title : "Loading"}
                  <span></span>
                </h1>
                <p>{props.data ? props.data.paragraph : "Loading"}</p>
                <a
                  href="#projects"
                  className="btn btn-custom btn-lg page-scroll"
                >
                  View Projects
                </a>{" "}
                <a
                  href="/Adetayo_Mathew_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-custom btn-lg"
                  style={{ marginLeft: "15px", backgroundColor: "rgba(255,255,255,0.2)", border: "2px solid #fff", color: "#fff" }}
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
