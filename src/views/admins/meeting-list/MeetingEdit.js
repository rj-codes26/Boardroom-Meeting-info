import React, { useState, useEffect } from "react";
import { MenuItem } from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import './style.css'
import { Grid, InputLabel, FormGroup, Button } from '@mui/material';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import Form from 'react-bootstrap/Form';
import { useNavigate } from "react-router-dom";
import Select from '@mui/material/Select';
import { useAuthState } from '../../../Context/context';
import { useParams } from 'react-router-dom';

const MeetingEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [end_time, setEndTime] = useState("");
  const [start_time, setStartTime] = useState("");
  const [priority, setPriority] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState("");
  const [validationError, setValidationError] = useState({});
  const [bookings, setBookings] = useState([]);
  const [host_name, setHostName] = useState("")
  const status = 1;

  const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/booking_edit/${id}`);
      setBookings(response.data);
      console.log(response.data)
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const updateMeetings = async (e) => {
    e.preventDefault();

    const userData = {
      user_id: user_id,
      topic: topic || bookings.topic,
      date: date || bookings.date,
      end_time: end_time || bookings.end_time,
      start_time: start_time|| bookings.start_time,
      priority: priority || bookings.priority,
      description: description || bookings.description,
      host_name: host_name || bookings.host_name,
      status: status || bookings.status
    };

    try {
      const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
      Swal.fire({
        icon: "success",
        text: response.data.message
      });
      navigate('/meeting_list');
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setValidationError(error.response.data.errors);
      } else {
        Swal.fire({
          text: error.response ? error.response.data.message : "Error updating meeting",
          icon: "error"
        });
      }
    }
  }

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Edit Meeting">
        <hr />
        <Grid container spacing={2}>
          <Grid item xs={12}>

            {
              Object.keys(validationError).length > 0 && (
                <div className="row">
                  <div className="col-md-12">
                    <div className="alert alert-danger">
                      <ul className="mb-0">
                        {
                          Object.entries(validationError).map(([key, value]) => (
                            <li key={key}>{value}</li>
                          ))
                        }
                      </ul>
                    </div>
                  </div>
                </div>
              )
            }

            <Form onSubmit={updateMeetings}>
              <Grid container spacing={3}>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="Topic">
                    <InputLabel id="demo-simple-select-disabled-label" style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Topic</InputLabel>
                    <CustomTextField name="topic" type="text"  value={topic || bookings.topic} onChange={(event) => {
                      setTopic(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="Date">
                    <InputLabel id="demo-simple-select-disabled-label" style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Date</InputLabel>
                    <CustomTextField name="name" type="date"  value={date || bookings.date}  onChange={(event) => {
                      setDate(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
              </Grid>
              <br />
              <Grid container spacing={3}>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="Start Time">
                    <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Start Time</InputLabel>
                    <CustomTextField name="start_time" type="time"  value={start_time || bookings.start_time}   onChange={(event) => {
                      setStartTime(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="End Time">
                    <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>End time</InputLabel>
                    <CustomTextField name="end_date" type="time" value={end_time || bookings.end_time} defaultValue={bookings.end_time}  onChange={(event) => {
                      setEndTime(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
              </Grid>
              <Grid container spacing={3}>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="Status">
                    <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Priority</InputLabel>
                    <Select name="priority"   onChange={(event) => { setPriority(event.target.value) }}>
                      <MenuItem  value={priority || bookings.priority}> {bookings.priority}</MenuItem>
                      <MenuItem value="Low">Low</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                    </Select>
                  </FormGroup>
                </Grid>
                <Grid item xs={6} lg={6}>
                  <FormGroup controlId="Name">
                    <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Description</InputLabel>
                    <CustomTextField name="name" type="textarea" value={description || bookings.description}  onChange={(event) => {
                      setDescription(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
              </Grid>
              <Grid item xs={12} lg={12}>
                  <FormGroup controlId="Name">
                    <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Description</InputLabel>
                    <CustomTextField name="name" type="textarea" value={host_name || bookings.host_name}  onChange={(event) => {
                      setHostName(event.target.value)
                    }} />
                  </FormGroup>
                </Grid>
              <br /><br />
              <Button variant="contained" color="primary" fullWidth type="submit">
                Save
              </Button>

            </Form>
          </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingEdit;
