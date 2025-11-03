import React, { useState, useEffect } from "react";
import {
  Grid,
  InputLabel,
  Button,
  Select,
  MenuItem,
  Typography,
  Divider,
  Box,
  Chip,
  Stack,
  FormControl,
  FormHelperText,
} from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "../../../Context/context";
import { Puff as Loader } from "react-loader-spinner";
const labelSx = { fontSize: 13, letterSpacing: 0.2, fontWeight: 600, color: "#1c48c3", mb: 0.5 };
const fieldSx = { mt: 0.5 };
const sectionTitleSx = { fontWeight: 700, fontSize: 18 };

const MeetingCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [date, setDate] = useState("");
  const [end_time, setEndTime] = useState("");
  const [start_time, setStartTime] = useState("");
  const [priority, setPriorty] = useState("");
  const [description, setDescription] = useState("");
  const [host_id, setHostName] = useState("");
  const [topic, setTopic] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [topicError, setTopicError] = useState("");
  const [validationError, setValidationError] = useState({});

  const [users, setUsers] = useState([]);
  const [attendanceMembers, setAttendanceMembers] = useState([]);

  const status = 1;
  const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(`${Constants.API_PATH}/staffs`);
      setUsers(data || []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  // send email about a booking
  const sendMail = async (bookingId) => {
    try {
      const { data } = await axios.get(`${Constants.API_PATH}/send-mail/${bookingId}`);
      Swal.fire({ icon: "info", text: data.message || "Email sent successfully" });
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.response?.data?.message || "Failed to send email",
      });
    }
  };

  const resetForm = () => {
    setTopic("");
    setCustomTopic("");
    setTopicError("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setPriorty("");
    setDescription("");
    setHostName("");
    setAttendanceMembers([]);
    setValidationError({});
  };

  const createMeetings = async (e) => {
    e.preventDefault();
    setLoading(true);

    const finalTopic = topic === "Other" ? customTopic.trim() : topic;

    if (topic === "Other" && !finalTopic) {
      setTopicError("Please enter a topic");
      setLoading(false);
      return;
    }

    const userData = {
      user_id: user_id,
      topic: finalTopic,
      host_id,
      date,
      end_time,
      start_time,
      priority,
      description,
      status,
      user_email: user.email,
      user_name: user.name,
      attendance_members: attendanceMembers,
    };

    try {
      const response = await axios.post(`${Constants.API_PATH}/bookings`, userData);
      setLoading(false);
      Swal.fire({ icon: "success" });
      navigate("/admin/meeting_list");
      await sendMail(response.data.booking.id);
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.status === 422) {
        setValidationError(error.response.data.errors);
      } else {
        Swal.fire({
          text: error.response ? error.response.data.message : "Error Create meeting",
          icon: "error",
        });
      }
    }
  };

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Add New">
        <Box component="hr" sx={{ border: 0, height: 1, bgcolor: "#edf2f7", mb: 2 }} />

        <Grid container spacing={2}>
          <Grid item xs={12}>
            {Object.keys(validationError).length > 0 && (
              <Box sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: "#fde8e8", color: "#7a2424" }}>
                <ul style={{ margin: 0, paddingInlineStart: 18 }}>
                  {Object.entries(validationError).map(([key, value]) => (
                    <li key={key}>{value}</li>
                  ))}
                </ul>
              </Box>
            )}

            <Form onSubmit={createMeetings}>
              <Grid container spacing={2}>
                {topic === "Other" ? (
                  <>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel sx={labelSx}>Topic</InputLabel>
                        <Select
                          value={topic}
                          onChange={(event) => {
                            const v = event.target.value;
                            setTopic(v);
                            if (v !== "Other") {
                              setCustomTopic("");
                              setTopicError("");
                            }
                          }}
                          displayEmpty
                          sx={fieldSx}
                        >
                          <MenuItem value="">
                          </MenuItem>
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
                          <MenuItem value="Meeting on Hostel & Electricity Utilization">
                            Meeting on Hostel & Electricity Utilization
                          </MenuItem>
                          <MenuItem value="JIM - Research Meeting">JIM - Research Meeting</MenuItem>
                          <MenuItem value="QRM - STTAR">QRM - STTAR</MenuItem>
                          <MenuItem value="QRM - Franchise">QRM - Franchise</MenuItem>
                          <MenuItem value="MRM - STTAR">MRM - STTAR</MenuItem>
                          <MenuItem value="MRM - Franchise">MRM - Franchise</MenuItem>
                          <MenuItem value="Deputy Director Sports Review">Deputy Director Sports Review</MenuItem>
                          <MenuItem value="Discussion on Admissions">Discussion on Admissions</MenuItem>
                          <MenuItem value="Other">Other</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth error={Boolean(topicError)}>
                       
                        <CustomTextField
                          fullWidth
                          placeholder="Type your topic"
                          value={customTopic}
                          onChange={(e) => {
                            setCustomTopic(e.target.value);
                            if (e.target.value.trim()) setTopicError("");
                          }}
                          sx={fieldSx}
                        />
                        {topicError && <FormHelperText>{topicError}</FormHelperText>}
                      </FormControl>
                    </Grid>
                  </>
                ) : (
                  <Grid item xs={12} md={12}>
                    <FormControl fullWidth>
                      <InputLabel sx={labelSx}>Topic</InputLabel>
                      <Select
                        value={topic}
                        onChange={(event) => {
                          const v = event.target.value;
                          setTopic(v);
                          if (v !== "Other") {
                            setCustomTopic("");
                            setTopicError("");
                          }
                        }}
                        displayEmpty
                        sx={fieldSx}
                      >
                        <MenuItem value="">
                        
                        </MenuItem>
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
                        <MenuItem value="Meeting on Hostel & Electricity Utilization">
                          Meeting on Hostel & Electricity Utilization
                        </MenuItem>
                        <MenuItem value="JIM - Research Meeting">JIM - Research Meeting</MenuItem>
                        <MenuItem value="QRM - STTAR">QRM - STTAR</MenuItem>
                        <MenuItem value="QRM - Franchise">QRM - Franchise</MenuItem>
                        <MenuItem value="MRM - STTAR">MRM - STTAR</MenuItem>
                        <MenuItem value="MRM - Franchise">MRM - Franchise</MenuItem>
                        <MenuItem value="Deputy Director Sports Review">Deputy Director Sports Review</MenuItem>
                        <MenuItem value="Discussion on Admissions">Discussion on Admissions</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                )}

                {/* Rest: all 6 / 6 */}
                <Grid item xs={12} md={6}>
                  <InputLabel sx={labelSx}>Date</InputLabel>
                  <CustomTextField
                    fullWidth
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    sx={fieldSx}
                  />
                </Grid>

                 <Grid item xs={12} md={3}>
                 
                  <InputLabel sx={labelSx}>Start Time</InputLabel>
                  <CustomTextField
                    fullWidth
                    
                    type="time"
                    value={start_time}
                    onChange={(e) => setStartTime(e.target.value)}
                    sx={fieldSx}
                  />
                </Grid>

                <Grid item xs={12} md={3}>
                  <InputLabel sx={labelSx}>End Time</InputLabel>
                  <CustomTextField
                    fullWidth
                    type="time"
                    value={end_time}
                    onChange={(e) => setEndTime(e.target.value)}
                    sx={fieldSx}
                  />
                </Grid> 
   

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel sx={labelSx}>Priority</InputLabel>
                    <Select
                      value={priority}
                      onChange={(e) => setPriorty(e.target.value)}
                      sx={fieldSx}
                      displayEmpty
                    >
                      <MenuItem value="">
                      
                      </MenuItem>
                      <MenuItem value="Low">Low</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  {/* <InputLabel sx={labelSx}>Description</InputLabel> */}
                  <CustomTextField
                   type="textarea"
                     fullWidth
                    // multiline
                    minRows={3}
                    maxRows={6}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description"
                    sx={fieldSx}
                  />
                </Grid>
              </Grid>

              {/* Section: Participants */}
              <Box mt={4}>
                <Typography sx={sectionTitleSx} gutterBottom>
                  Participants
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel sx={labelSx}>Host Name</InputLabel>
                    <Select
                      fullWidth
                      value={host_id}
                      onChange={(e) => setHostName(e.target.value)}
                      sx={fieldSx}
                      displayEmpty
                    >
                      <MenuItem value="">
                       
                      </MenuItem>
                      {users.map((u) => (
                        <MenuItem key={u.id} value={u.id}>
                          {u.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel sx={labelSx}>Attendance Members</InputLabel>
                    <Select
                      multiple
                      fullWidth
                      value={attendanceMembers}
                      onChange={(e) => setAttendanceMembers(e.target.value)}
                      renderValue={(selected) => (
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                          {selected.map((id) => {
                            const name = users.find((u) => u.id === id)?.name || id;
                            return <Chip key={id} label={name} />;
                          })}
                        </Box>
                      )}
                      MenuProps={{ PaperProps: { style: { maxHeight: 48 * 6.5, width: 280 } } }}
                      sx={fieldSx}
                    >
                      {users.map((u) => (
                        <MenuItem key={u.id} value={u.id}>
                          {u.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Actions */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
                <Button variant="contained" color="primary" type="submit" fullWidth>
                  Save
                </Button>
                <Button variant="outlined" color="inherit" onClick={resetForm} fullWidth>
                  Reset
                </Button>
              </Stack>
            </Form>

            {loading && (
              <div className="full-screen-spinner">
                <Loader type="Puff" color="#00BFFF" height={100} width={100} timeout={3000} />
              </div>
            )}
          </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingCreate;
