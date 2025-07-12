import React, { useState } from "react";
import { MenuItem } from '@mui/material';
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
import Select from '@mui/material/Select';
import { useAuthState } from '../../../Context/context';
// import CircularProgress from '@mui/material/CircularProgress';
// import { BeatLoader } from 'react-spinners';
import { Puff as Loader } from 'react-loader-spinner';
// import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'; // Import the CSS

const MeetingCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState("")
  const [end_time, setEndTime] = useState("")
  const [start_time, setStartTime] = useState("")
  const [priority, setPriorty] = useState("")
  const [description, setDescription] = useState("")
  const [host_name, setHostName] = useState("")
  const [topic,  setTopic] = useState("")
  const [validationError,setValidationError] = useState({})
  const status = 1
  const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;
  

  const createMeetings = async (e) => {
    e.preventDefault();
    setLoading(true);
    // console.log(name);
    const userData = {
      user_id:user_id,
      topic:topic,
      host_name:host_name,
      date:date,
      end_time:end_time,
      start_time:start_time,
      priority:priority,
      description:description,
      status:status,
      user_email:user.email,
      user_name:user.name
    };
    try {
    const response = await axios.post(`${Constants.API_PATH}/bookings`, userData); 
    setLoading(false);

    Swal.fire({
      icon: "success",
      text: response.data.message
    });
    navigate('/meeting_list');
    
  } catch (error) {
    setLoading(false);
    if (error.response && error.response.status === 422) {
      setValidationError(error.response.data.errors);
    } else {
      Swal.fire({
        text: error.response ? error.response.data.message : "Error Create meeting",
        icon: "error"
      });
    }
  }
}
  //   await axios.post(Constants.API_PATH+'/bookings', userData).then(({data})=>{
  //     // console.log('shdghsd');
  //     Swal.fire({
  //       icon:"success",
  //       text:data.message
  //     })
  //     navigate('/meeting_list');
     
  //     //  navigate("/")
  //   }).catch(({response})=>{
  //     if(response.status===422){
  //       setValidationError(response.data.errors)
  //     }else{
  //       Swal.fire({
  //         text:response.data.message,
  //         icon:"error"
  //       })
  //     }
  //   })
  // }

   // send email 



  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Add New">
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
                
                <Form onSubmit={ createMeetings} >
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
                      <Grid item xs={12} lg={12}>
                        
                        <FormGroup controlId="Host Name">
                            <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Host Name</InputLabel>
                            <CustomTextField name="host_name" type="textarea" value={host_name} onChange={(event)=>{
                              setHostName(event.target.value)

                            }}/>
                        </FormGroup>  
                      </Grid>
                      <br/><br/>
                          <Button variant="contained" color="primary" 
                          fullWidth type="submit" >
                            Save
                          </Button>
                      
                </Form>
                {loading && (
        <div className="full-screen-spinner">
         <Loader
            type="Puff"
            color="#00BFFF"
            height={100}
            width={100}
            timeout={3000} // Set timeout value in milliseconds
          />
        </div>
      )}
                {/* {loading && (
        <div className="spinner">
          <BeatLoader size={15} color={'#123abc'} loading={loading} />
        </div>
      )} */}
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingCreate;
