import React, { useEffect, useState } from "react";
import { Select, MenuItem } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import DashboardCard from '../../../components/shared/DashboardCard';
import Chart from 'react-apexcharts';
import { Grid, Stack, Typography, Avatar,Button } from '@mui/material';
import ProfileImg from '../../../assets/images/profile/Boardroom Image.jpg';
import PageContainer from '../../../components/container/PageContainer';
import { Link } from "react-router-dom";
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
    <Grid style={{marginTop:"10px",height:"88px"}}>
       <Grid container spacing={2} style={{backgroundColor:"#fff",borderRadius:"0px",background:"linear-gradient(135deg, rgb(254 254 254) 0%, rgb(254 254 254) 100%)",boxShadow: "rgb(254 254 254) 0px 0px 15px 0px"}}>
     
          <Grid item xs={12} lg={5}> 
                  <br/>
                  {bookings.map((product) => (
                  <div>
                  <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",lineHeight:" 70px",fontSize:"30px"}}>Meeting Presently Underway</Typography>
                  <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",lineHeight:" 70px",fontSize:"20px"}}>Date  :{product.date} Time : {product.start_time}-{product.end_time}</Typography>
                  <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",lineHeight:" 70px"}}>Topic : {product.topic}</Typography> 
                  <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",lineHeight:" 70px"}}>By : {product.users.name}</Typography>
                  </div>
                  ))} 
          </Grid>
         
          <Grid item xs={12}  lg={7} >
                    <img src={ProfileImg} alt="img" style={{marginLeft:"-38px",marginTop:"-17px"}} />
          </Grid>
          </Grid>
        </Grid>
        <br/>
        <br/>
     
            
            </>         
      
    );
};

export default ProfileDetails;
