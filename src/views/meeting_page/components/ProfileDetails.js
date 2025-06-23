import React, { useEffect, useState } from "react";
import { Grid,  Typography,} from '@mui/material';
import ProfileImg from '../../../assets/images/profile/Boardroom Image.jpg';
import './DailyCalendar.css'; 
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const ProfileDetails = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/today_current_bookings`);
      setBookings(response.data);
      console.log("ds",response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };
console.log('z',bookings)



   
    return (
       <>
    {/* <Grid style={{paddingLeft:"141px",paddingRight:"150px",marginTop:"0px",height:"88px"}}> */}
    <Grid style={{marginTop:"40px",height:"88px"}}>
       <Grid container spacing={2} style={{backgroundColor:"#ffffff",borderRadius:"0px",background:"linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",boxShadow: "rgb(254 254 254) 0px 0px 15px 0px"}}>
     
          <Grid item xs={18} lg={6}> 
                  <br/>
                  {bookings.length > 0 ? (
                  bookings.map((product) => (
                    <div key={product.id}>
                      
                      <Typography variant="h2" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "35px" }}>Meeting Presently Underway</Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "26px", marginLeft: "8px" }}>Date: <span>{product.date}</span> - Time: <span>{product.start_time} | {product.end_time}</span></Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", fontSize: "28px", marginLeft: "20px" }}>Topic: {product.topic}</Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", fontSize: "28px", marginLeft: "20px" }}>Host: {product.host_name}</Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", fontSize: "28px",marginLeft: "20px" }}>Booked By: Amrita</Typography>
                      
                      
                    </div>
                  ))
                ) : (
                      <Typography variant="h2" style={{ textAlign: "center", fontSize: "48px", marginBottom: "20px" }}>
                         <span style={{ color: "#0c54a0" }}>Meeting Presently<br /></span>
                         
                         <span

                       style={{
                       background: "linear-gradient(to right, #ff4b5c, #7f5af0, #0096ff)",
                       WebkitBackgroundClip: "text",
                       WebkitTextFillColor: "transparent",
                      display: "inline-block"
                      }}>
                        
                       <h6>Underway</h6>
                          </span>
                          <h6 style={{color:"#000000",fontFamily: "caprasimo"}}>(Great minds are connecting — progress is in motion.)</h6>
                       
                        </Typography>
                )}
                

          </Grid>
         
          <Grid item xs={6}  lg={4} >
                    <img src={ProfileImg} alt="img" style={{marginTop:"-20px",height: "300px",width:"500px",marginLeft:"440px"}} />
           
          </Grid>
          </Grid>
        </Grid>
        <br/>
        <br/>
     
            
            </>         
      
    );
};

export default ProfileDetails;
