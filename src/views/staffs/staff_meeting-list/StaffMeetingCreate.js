import React, { useState } from "react";
import { Select, MenuItem } from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import './style.css'
import { Grid,InputLabel,FormGroup,Button} from '@mui/material';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import Form from 'react-bootstrap/Form';

import { useNavigate } from "react-router-dom";
import * as ApiService from '../../../service/ApiService';
import { useAuthState } from '../../../Context/context';
const MeetingCreate = () => {
  const navigate = useNavigate();

  const [date, setDate] = useState("")
  const [end_time, setEndTime] = useState("")
  const [start_time, setStartTime] = useState("")
  const [priority, setPriorty] = useState("")
  const [description, setDescription] = useState("")
  const [validationError,setValidationError] = useState({})
  const [topic,  setTopic] = useState("")

  const userWithToken = ApiService.checkLogin;
  console.log("User fetchedxcs-", userWithToken);
 const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;


const createStaffMeetings = async (e) => {
  e.preventDefault();

  const userData = {
    topic,
    user_id,
    date,
    end_time,
    start_time,
    priority,
    description
  };

  try {
    const response = await axios.post(Constants.API_PATH + '/bookings', userData);
    const createdBooking = response.data.booking;

    Swal.fire({
      icon: "success",
      text: response.data.message || "Meeting created successfully!"
    });

    // ✅ Separate API call to send email
    if (createdBooking?.id) {
      console.log("sendmail")
      await sendMail(createdBooking.id);
    }

    navigate('/staff_meeting_list');
  } catch (error) {
    if (error.response?.status === 422) {
      setValidationError(error.response.data.errors);
    } else {
      Swal.fire({
        icon: "error",
        text: error.response?.data?.message || "Something went wrong!"
      });
    }
  }
};

// ✅ This is correct
const sendMail = async (id) => {
  try {
    const { data } = await axios.get(Constants.API_PATH + '/send-mail/' + id);
    Swal.fire({
      icon: "info",
      text: data.message || "Email sent successfully"
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      text: error.response?.data?.message || "Failed to send email"
    });
  }
};

  

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Add New Meeting" >
      <hr></hr>
      <Grid container spacing={2}>
          <Grid item xs={12}>
       
                {
                  Object.keys(validationError).length > 0 && (
                    <div className="row">
                      <div className="col-md-12">
                        <div className="alert alert-danger">
                          <ul className="mb-0">
                            {
                              Object.entries(validationError).map(([key, value])=>(
                                <li key={key}>{value}</li>   
                              ))
                            }
                          </ul>
                        </div>
                      </div>
                    </div>
                  )
                }
                
                <Form onSubmit={ createStaffMeetings } >
                <Grid container spacing={3}>
                <Grid item xs={6} lg={6}>
                            <FormGroup controlId="Topic">
                            
    
    
    
   
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Topic</InputLabel>
                                <CustomTextField name="topic" type="text" value={topic} onChange={(event)=>{
                                  setTopic(event.target.value)

                                }}/>
                            </FormGroup>  
                     </Grid>
                      <Grid item xs={6} lg={6}>
                  
                            <FormGroup controlId="Date">
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Date</InputLabel>
                                <CustomTextField name="name" type="date" value={date} onChange={(event)=>{
                                  setDate(event.target.value)

                                }}/>
                            </FormGroup>  
                     </Grid>
                     </Grid>
                     <br/>
                     <Grid container spacing={3}>
                     <Grid item xs={6} lg={6}>
                        <FormGroup controlId="Start Time">
                          <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Start Time</InputLabel>
                          <CustomTextField name="start_time" type="time" value={start_time} onChange={(event)=>{
                                setStartTime(event.target.value)
                              }}/>                              
                          </FormGroup> 
                  
                      </Grid>
                      <Grid item xs={6} lg={6}>
                           <FormGroup controlId="End Time">
                            <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>End time</InputLabel>
                            <CustomTextField name="end_date" type="time" value={end_time} onChange={(event)=>{
                                  setEndTime(event.target.value)
                                }}/>
                                
                            </FormGroup>  
                  
                          </Grid>
                      </Grid>
                      <br/>
                      <Grid container spacing={3}>
                          <Grid item xs={6} lg={6}>
                            <FormGroup controlId="Status">
                              <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Priority</InputLabel>
                                <Select name="{priority}" onChange={(event)=>{ setPriorty(event.target.value)}}> 
                                <MenuItem default value="Select Status">Select Status</MenuItem>
                                <MenuItem value="Low">Low</MenuItem>
                                <MenuItem value="Medium">Medium</MenuItem>
                                <MenuItem value="High">High</MenuItem>
                                </Select>
                            </FormGroup>  
                        </Grid>
                        <Grid item xs={6} lg={6}>
                        
                          <FormGroup controlId="Name">
                              <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Description</InputLabel>
                              <CustomTextField name="name" type="textarea" value={description} onChange={(event)=>{
                                setDescription(event.target.value)

                              }}/>
                          </FormGroup>  
                        </Grid>
                      </Grid>
                      <br/><br/>
                          <Button variant="contained" color="primary" 
                          fullWidth type="submit">
                            Save
                          </Button>
                      
                </Form>
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingCreate;
