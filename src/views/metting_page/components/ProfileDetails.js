import React from 'react';
import { Select, MenuItem } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import DashboardCard from '../../../components/shared/DashboardCard';
import Chart from 'react-apexcharts';
import { Grid, Stack, Typography, Avatar,Button } from '@mui/material';
import ProfileImg from '../../../assets/images/profile/Boardroom Image.jpg';
import PageContainer from '../../../components/container/PageContainer';
import { Link } from "react-router-dom";
import './DailyCalendar.css'; 
const ProfileDetails = () => {


   
    return (
       <>
    <Grid style={{paddingLeft:"141px",paddingRight:"150px",marginTop:"0px",height:"88px"}}>
       <Grid container spacing={2} style={{backgroundColor:"#fff",borderRadius:"0px",background:"linear-gradient(135deg, rgb(254 254 254) 0%, rgb(254 254 254) 100%)",boxShadow: "rgb(254 254 254) 0px 0px 15px 0px"}}>
       <Grid item xs={12} lg={5}> 
              <br/>
              <Typography variant="h3" mb={1} style={{textAlign:"left",color:"#0c54a0",lineHeight:" 50px"}}>Meeting Presently Underway</Typography>
              <Typography variant="h3" mb={1} style={{textAlign:"left",color:"#0c54a0",lineHeight:" 50px"}}>Date........... Time...............</Typography>
               <Typography variant="h3" mb={1} style={{textAlign:"left",color:"#0c54a0",lineHeight:" 50px"}}>Topic.................................</Typography>
               <Typography variant="h3" mb={1} style={{textAlign:"left",color:"#0c54a0",lineHeight:" 50px"}}>By...................................</Typography>
      </Grid>
      <Grid item xs={12}  lg={7} >
                    <img src={ProfileImg} alt="img" style={{height:"320px",width:"482px"}} />
        </Grid>
       
        </Grid>
        <br/>
        <br/>
        <Grid container spacing={3} style={{backgroundColor:"#fff",borderRadius:"0px",background:"linear-gradient(135deg, rgb(254 254 254) 0%, rgb(254 254 254) 100%)",boxShadow: "rgb(254 254 254) 0px 0px 15px 0px",marginBottom:"30px",height:"88px"}}>
       
            <Grid item xs={4} lg={3}>
        {/* <Button style={{backgroundColor:"#0c54a0",width: "400px",borderRadius:"10px"}} variant="contained" size="medium" textAlign="center" component={Link} to="/metting_create">
              New Meetings
            </Button> */}
            </Grid>
            <Grid item xs={6} lg={8}>
        <Button style={{backgroundColor:"#0c54a0",width: "400px",borderRadius:"10px"}} variant="contained" size="medium" textAlign="center" component={Link} to="/auth/login">
              New Meetings
            </Button>
            </Grid>
          </Grid>
        </Grid>

          <Grid item xs={12} lg={12} style={{paddingLeft:"100px",paddingRight:"100px"}}>
          
           </Grid> 
            
            </>         
      
    );
};

export default ProfileDetails;
