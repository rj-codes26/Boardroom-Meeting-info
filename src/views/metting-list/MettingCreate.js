import React, { useEffect, useState } from "react";
import { Select, MenuItem } from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../constants/Constants';
import PageContainer from '../../components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import './style.css'
import { Grid,InputLabel} from '@mui/material';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { styled } from '@mui/material/styles';
import { Link,useNavigate } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';

const MettingCreate = () => {
  const navigate = useNavigate();

  const [date, setDate] = useState("")
  const [end_time, setEndTime] = useState("")
  const [start_time, setStartTime] = useState("")
  const [priority, setPriorty] = useState("")
  const [description, setDescription] = useState("")
  const [validationError,setValidationError] = useState({})
 

  const createMeetings = async (e) => {
    e.preventDefault();
    // console.log(name);
    const userData = {
      // user_id:user_id,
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
      navigate('/booking_slot');
     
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
      <DashboardCard title="Meeting List">
      <Grid container spacing={2}>
          <Grid item xs={12}>
          <hr />
              <div className="form-wrapper">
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
                
                    
                    <div className="row">
                      <div className="col-md-4">
                            <Form.Group controlId="Date">
                            <InputLabel id="demo-simple-select-disabled-label">Date</InputLabel>
                                <Form.Control name="name" type="date" value={date} onChange={(event)=>{
                                  setDate(event.target.value)

                                }}/>
                            </Form.Group>  
                      </div>
                    <div className="col-md-4">
                        <Form.Group controlId="Start Date">
                          <Form.Label>Start Time</Form.Label>
                          <Form.Control name="start_time" type="time" value={start_time} onChange={(event)=>{
                                setStartTime(event.target.value)

                              }}/>
                              
                          </Form.Group> 
                    </div>
                    <div className="col-md-4">
                      <Form.Group controlId="End Time">
                            <Form.Label>End timr</Form.Label>
                            <Form.Control name="end_date" type="time" value={end_time} onChange={(event)=>{
                                  setEndTime(event.target.value)
                                }}/>
                                
                            </Form.Group>  
                    </div>
                    <br/>
                    <div className="row" style={{marginTop:"15px"}}>
                    <div className="col-md-6">
                        <Form.Group controlId="Status">
                          <Form.Label>Priority</Form.Label><br />
                            <select name="{priority}"    className="form-control" onChange={(event)=>{ setPriorty(event.target.value)}}> 
                                <option value="">Select Type</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </Form.Group>  
                    </div>

                    <div className="col-md-6">
                          <Form.Group controlId="Name">
                              <Form.Label>Description</Form.Label>
                              <Form.Control name="name" type="textarea" value={description} onChange={(event)=>{
                                setDescription(event.target.value)

                              }}/>
                          </Form.Group>  
                    </div>
                    </div>
                    </div>
                    <Button variant="primary" className="btn btn-primary mt-3 float-end widthClass" size="md" block="block" type="submit" style={{width: "100%"}}>
                      Save
                    </Button>
                </Form>
              </div>
    
       
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MettingCreate;
