import React, { useState } from "react";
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

const StaffCreate = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone_no, setPhoneNo] = useState("")
  const [validationError,setValidationError] = useState({})
 
  const userWithToken = ApiService.checkLogin;
  console.log("User fetchedxcs-", userWithToken);
  const createMeetings = async (e) => {
    e.preventDefault();
    // console.log(name);
    const userData = {
      // user_id:user_id,
      name:name,
      email:email,
      password:password,
      role_id:2,
    phone_no:phone_no
    };
  
  
    await axios.post(Constants.API_PATH+'/staffs', userData).then(({data})=>{
      // console.log('shdghsd');
      Swal.fire({
        icon:"success",
        text:data.message
      })
      navigate('/staff_list');
     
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
                            <FormGroup controlId="Name">
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Name</InputLabel>
                                <CustomTextField name="name" type="text" value={name} onChange={(event)=>{
                                  setName(event.target.value)

                                }}/>
                            </FormGroup>  
                     </Grid>

                     <Grid item xs={6} lg={6}>
                            <FormGroup controlId="Mobile Number">
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Mobile</InputLabel>
                                <CustomTextField name="phone_no" type="text" value={phone_no} onChange={(event)=>{
                                  setPhoneNo(event.target.value)

                                }}/>
                            </FormGroup>  
                     </Grid>
                     
                    
                     </Grid>
                     <br/>
                     <Grid container spacing={3}>
                     <Grid item xs={6} lg={6}>
                            <FormGroup controlId="Email">
                            <InputLabel id="demo-simple-select-disabled-label" style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>Email</InputLabel>
                                <CustomTextField name="name" type="text" value={email} onChange={(event)=>{
                                  setEmail(event.target.value)

                                }}/>
                            </FormGroup>  
                     </Grid>
                     <Grid item xs={6} lg={6}>
                        <FormGroup controlId="Password">
                          <InputLabel style={{fontSize: "16px",lineHeight: "50px",textTransform: "uppercase",fontWeight:" 600",color: "#1c48c3"}}>password</InputLabel>
                          <CustomTextField name="password" type="password" value={password} onChange={(event)=>{
                                setPassword(event.target.value)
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

export default StaffCreate;
