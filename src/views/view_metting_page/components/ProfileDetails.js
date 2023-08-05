import React, { useEffect, useState } from "react";
import { Grid,  Typography, Button,InputLabel,FormGroup} from '@mui/material';
import ProfileImg from '../../../assets/images/profile/open-folder-folder-with-documents-document-protection-concept_183665-104.avif';
import './DailyCalendar.css'; 
import axios from 'axios';
import * as Constants from '../../../constants/Constants';
import { Link } from "react-router-dom";
import Form from 'react-bootstrap/Form';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import ViewFileHomePage from './ViewFileHomePage';
import { async } from './../../../Context/action';

const ProfileDetails = () => {
  const [bookings, setBookings] = useState([]);
  const [passcode,setPasscode]= useState([])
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


const viewMeetings = async()=>{

}



   
    return (
       <>
    {/* <Grid style={{paddingLeft:"141px",paddingRight:"150px",marginTop:"0px",height:"88px"}}> */}
    <Grid style={{marginTop:"40px",height:"88px"}}>
       <Grid container spacing={2} style={{backgroundColor:"#fff",borderRadius:"0px",background:"linear-gradient(135deg, rgb(254 254 254) 0%, rgb(254 254 254) 100%)",boxShadow: "rgb(254 254 254) 0px 0px 15px 0px"}}>
     
          <Grid item xs={16} lg={6}> 
                  <br/>
                  {bookings.length > 0 ? (
                  bookings.map((product) => (
                    <div key={product.id}>
                      <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "35px" }}>Meeting Presently Underway</Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "24px", marginLeft: "8px" }}>Date: <span>{product.date}</span> - Time: <span>{product.start_time} | {product.end_time}</span></Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", marginLeft: "46px" }}>Topic: {product.topic}</Typography>
                      <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", marginLeft: "46px" }}>By: {product.users.name}</Typography>
                    </div>
                  ))
                ) : (
                  <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "35px" }}>No Meeting Presently Underway</Typography>
                )}

          </Grid>
         
          <Grid item xs={8}  lg={6} >
        
          <img src={ProfileImg} alt="img" style={{marginTop:"-17px",height: "400px"}} />

          <Form onSubmit={ viewMeetings} >
      <FormGroup controlId="Topic">
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Enter the Passcode</InputLabel>
                                <CustomTextField name="passcode" type="text" value={passcode} onChange={(event)=>{
                                  setPasscode(event.target.value)

                                }}/>
                            </FormGroup>  
     
     
        {/* <div className="col-md-6" style={{width:"135px"}}>  */}
        <Button color="primary" variant="contained" type ="submit" style={{backgroundColor:"#0c54a0",width: "280px",height:" 47px",fontSize: "20px", borderRadius:"10px",marginLeft:"80px" ,marginBottom:"30px"}}>View File</Button>

          {/* <Button color="primary" variant="contained" onclick={()=>sendMail(booking.id)} onClick={() => updateBookingStatus(booking.id)}>Update Status</Button> */}
        {/* </div> */}
    </Form>



      
        {/* <Button style={{backgroundColor:"#0c54a0",width: "280px",height:" 47px",fontSize: "20px", borderRadius:"10px",marginLeft:"80px" ,marginBottom:"30px"}} variant="contained" size="medium" textAlign="center" component={Link} to="/view_file">
         View File
        </Button> */}
           
          </Grid>
          </Grid>
        </Grid>
        <br/>
        <br/>
     
            
            </>         
      
    );
};

export default ProfileDetails;
