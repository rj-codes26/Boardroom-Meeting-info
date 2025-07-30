import React, { useState,useEffect } from "react";
import { MenuItem } from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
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
  const [host_id, setHostName] = useState("")
  const [topic,  setTopic] = useState("")
  const [validationError,setValidationError] = useState({})
  const [users, setUsers] = useState([]);
  const [attendanceMembers, setAttendanceMembers] = useState([]);
  const status = 1
  const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;
  


useEffect(() => {
  fetchUsers();
}, []);

const fetchUsers = async () => {
  try {
    const { data } = await axios.get(`${Constants.API_PATH}/staffs`);
    setUsers(data);
  } catch (error) {
    console.error("Failed to fetch users:", error);
  }
};

  const createMeetings = async (e) => {
    e.preventDefault();
    setLoading(true);
    // console.log(name);
      const userData = {
      user_id: user_id,
      topic,
      host_id,
      date,
      end_time,
      start_time,
      priority,
      description,
      status,
      user_email: user.email,
      user_name: user.name,
      attendance_members: attendanceMembers  // <- NEW
    };
console.log("check data",userData)
    try {
     const response = await axios.post(`${Constants.API_PATH}/bookings`, userData); 
    setLoading(false);

    Swal.fire({
      icon: "success",
      // text: response.data.message
    });

    navigate('/admin/meeting_list');
    console.log("sendmail",response.data.booking)
     await sendMail(response.data.booking.host_id);
   
    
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
                    <InputLabel
                      id="topic-select-label"
                      style={{
                        fontSize: "16px",
                        lineHeight: "50px",
                        textTransform: "uppercase",
                        fontWeight: "600",
                        color: "#1c48c3"
                      }}
                    >
                      Topic
                    </InputLabel>
                    <Select
                      labelId="topic-select-label"
                      id="topic-select"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                      fullWidth
                      displayEmpty
                    >
                      <MenuItem value="">Select a Topic</MenuItem>
                      <MenuItem value="MRM - JIM">MRM - JIM</MenuItem>
                      <MenuItem value="MRM - JSB">MRM - JSB</MenuItem>
                      <MenuItem value="PR Review">PR Review</MenuItem>
                      <MenuItem value="HR Review">HR Review</MenuItem>
                      <MenuItem value="IT Review">IT Review</MenuItem>
                      <MenuItem value="Commercial Review">Commercial Review</MenuItem>
                      <MenuItem value="Infra Review">Infra Review</MenuItem>
                      <MenuItem value="QRM - Lucknow">QRM - Lucknow</MenuItem>
                      <MenuItem value="QRM - Kanpur">QRM - Kanpur</MenuItem>
                      <MenuItem value="QRM - Vasundhara">QRM - Vasundhara</MenuItem>
                      <MenuItem value="Internal Audit Meeting">Internal Audit Meeting</MenuItem>
                      <MenuItem value="Meeting on Hostel & Electricity Utilization">Meeting on Hostel & Electricity Utilization</MenuItem>
                      <MenuItem value="JIM - Research Meeting">JIM - Research Meeting</MenuItem>
                      <MenuItem value="QRM - STTAR">QRM - STTAR</MenuItem>
                      <MenuItem value="QRM - Franchise">QRM - Franchise</MenuItem>
                      <MenuItem value="MRM - STTAR">MRM - STTAR</MenuItem>
                      <MenuItem value="MRM - Franchise">MRM - Franchise</MenuItem>
                      <MenuItem value="Deputy Director Sports Review">Deputy Director Sports Review</MenuItem>
                      <MenuItem value="Discussion on Admissions">Discussion on Admissions</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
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
                      <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:"600",color: "#1c48c3"}}>Host Name</InputLabel>
                      <Select
                        fullWidth
                        value={host_id}
                        onChange={(e) => setHostName(e.target.value)}
                      >
                        <MenuItem value="">Select Host</MenuItem>
                        {users.map((user) => (
                          <MenuItem key={user.id} value={user.id}>
                            {user.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormGroup>
                      </Grid>
                      <Grid item xs={12} lg={12}>
                     <FormGroup controlId="Attendance Members">
                      <InputLabel style={{fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3"}}>
                        Attendance Members
                      </InputLabel>
                      <Select
                        multiple
                        fullWidth
                        value={attendanceMembers}
                        onChange={(e) => setAttendanceMembers(e.target.value)}
                        renderValue={(selected) => {
                          const names = selected
                            .map((id) => users.find((u) => u.id === id)?.name)
                            .filter(Boolean);
                          return names.join(', ');
                        }}
                      >
                        {users.map((user) => (
                          <MenuItem key={user.id} value={user.id}>
                            {user.name}
                          </MenuItem>
                        ))}
                      </Select>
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
