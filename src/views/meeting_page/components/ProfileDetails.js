import React, { useEffect, useState } from "react";
import boardroom from '../../../assets/images/profile/Boardroom Image.png';
import { Typography } from '@mui/material';
import './DailyCalendar.css';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const WebDesignBanner = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/today_current_bookings`);
      setBookings(response.data);
      console.log("ds", response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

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
  };

  const rightStyle = {
    flex: "1",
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

  const pinkText = {
    color: "#d94f8c",
    marginRight: "50px"
  };

  return (
    <div style={containerWrapperStyle}>
      <div style={cornerOverlayStyle}></div>
      <div style={containerStyle}>
        <div style={leftStyle}>
          <div>
            <h1 style={headingStyle}>
              {bookings.length > 0 ? (
                bookings.map((product) => (
                  <div key={product.id}>
                    <Typography
                      variant="h3"
                      mb={1}
                      style={{
                        textAlign: "center",
                        color: "#0c54a0",
                        lineHeight: "65px",
                        fontSize: "40px",
                        marginRight: "20px"
                      }}
                    >
                      Meeting Presently
                    </Typography>
                    <span style={pinkText}>Underway</span>

                    <Typography
                      variant="h3"
                      mb={1}
                      style={{
                        textAlign: "center",
                        color: "#0c54a0",
                        lineHeight: "65px",
                        fontSize: "24px",
                        marginTop: "40px",
                        marginRight: "50px"
                      }}
                    >
                      • Date: <span>{product.date}</span> <br />
                      • Time: <span>{product.start_time} | {product.end_time}</span>
                    </Typography>

                    <Typography
                      variant="h3"
                      mb={1}
                      style={{
                        textAlign: "center",
                        color: "#0c54a0",
                        lineHeight: "65px",
                        marginRight: "50px"
                      }}
                    >
                      • Topic: {product.topic}
                    </Typography>

                    <Typography
                      variant="h3"
                      mb={1}
                      style={{
                        textAlign: "left",
                        color: "#0c54a0",
                        lineHeight: "65px",
                        marginLeft: "60px"
                      }}
                    >
                      • By: {product.users.name}
                    </Typography>
                  </div>
                ))
              ) : (
                <Typography
                  variant="h3"
                  mb={1}
                  style={{
                    textAlign: "center",
                    color: "#0c54a0",
                    lineHeight: "65px",
                    fontSize: "35px"
                  }}
                >
                  No Meeting Presently Underway
                </Typography>
              )}
              <br />
              <br />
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
