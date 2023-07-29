import React, { useEffect, useState } from "react";
import { Select, MenuItem } from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import './style.css'
import { Grid,InputLabel,FormGroup,FormControlLabel,Button} from '@mui/material';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import Form from 'react-bootstrap/Form';
import { styled } from '@mui/material/styles';
import { Link,useNavigate } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';
import * as ApiService from '../../../service/ApiService';

const MettingCreate = () => {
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

  const createStaffMeetings = async (e) => {
    e.preventDefault();
    // console.log(name);
    const userData = {
      topic:topic,
     user_id:2,
      date:date,
      end_time:end_time,
      start_time:start_time,
      priority:priority,
      description:description
    };
 
    await axios.post(Constants.API_PATH+'/bookings', userData).then(({data})=>{
      // console.log('shdghsd');
      Swal.fire({
        icon:"success",
        text:data.message
      })
      navigate('/staff_metting_list');
     
      //  navigate("/")
    }).catch(({response})=>{
      if(response.status===422){
        setValidationError(response.data.errors)
      }else{
        Swal.fire({
          text:response.data.message,
          icon:"error"
        })
      }
    })
  }

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Add New Metting" >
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
                                <MenuItem value="0">Low</MenuItem>
                                <MenuItem value="1">Medium</MenuItem>
                                <MenuItem value="2">High</MenuItem>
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

export default MettingCreate;
