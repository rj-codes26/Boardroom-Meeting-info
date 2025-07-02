import React from "react";
import boardroom from '../../../assets/images/profile/Boardroom Image.png'

const WebDesignBanner = () => {
  const containerWrapperStyle = {
    position: "relative",
    padding: "8px", 
    backgroundColor: "#0c54a0", 
    borderRadius: "48px 0px 0px 0px", 
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",
    boxSizing: "border-box",
    clipPath: "polygon(134px 0, 100% 0px, 100% 100%, 0% 100%, 0% 114px)",
  };

  const containerStyle = {
    display: "flex",
    backgroundColor: "#ffffff",
    borderRadius: "40px 0px 0px 0px",
    flexWrap: "wrap",
    height: "530px",
    clipPath: "polygon(130px 0, 100% 0px, 100% 100%, 0% 100%, 0% 110px)",
    position: "relative",
    zIndex: 1,
  };

  const cornerOverlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "130px",
    height: "110px",
    backgroundColor: "#0c54a0", 
    clipPath: "polygon(0 0, 130px 0, 0 110px)",
    zIndex: 2, 
  };

  const leftStyle = {
    flex: "1",
    paddingLeft: "70px",
    minWidth: "300px",
    display: "flex",
    justifyContent: "center",
    // alignItems: "center",
  };

  const rightStyle = {
    flex: "1",
  //   minWidth: "300px",
  //   // display: "flex",
  //   justifyContent: "center",
  };

  const imageStyle = {
    width: "600px",
    borderRadius: "20px",
    maxWidth: "600px",
    height: "530px",
  };

  const headingStyle = {
    fontSize: "40px",
    textAlign: "center",
    paddingTop: "10px",
    color: "#0c54a0",
  };

  const pinkText = { color: "#d94f8c" };

  // const paragraphStyle = {
  //   fontSize: "18px",
  //   color: "#333",
  //   textAlign: "center",
  //   maxWidth: "320px",
  //   marginTop: "100px",
  //   lineHeight: "1.4",
  // };

  return (
    <div style={containerWrapperStyle}>
      <div style={cornerOverlayStyle}></div>
      <div style={containerStyle}>
        <div style={leftStyle}>
          <div>
            <h1 style={headingStyle}>
              Meeting Presently
              <br />
              <br />
              <span style={pinkText}>Underway</span>
            </h1>
          </div>
        </div>
        <div style={rightStyle}>
          <img
            src={boardroom}
            alt="Design Illustration"
            style={imageStyle}
          />
        </div>
      </div>
    </div>
  );
};

export default WebDesignBanner;
