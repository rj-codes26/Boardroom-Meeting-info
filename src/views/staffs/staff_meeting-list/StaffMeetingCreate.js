import React, { useState, useEffect } from "react";
import { Select, MenuItem, InputLabel, FormGroup, Button, Grid } from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import * as ApiService from "../../../service/ApiService";
import { useAuthState } from "../../../Context/context";

const MeetingCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [date, setDate] = useState("");
  const [end_time, setEndTime] = useState("");
  const [start_time, setStartTime] = useState("");
  const [priority, setPriorty] = useState("");
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState({});
  const [topic, setTopic] = useState("");
  const [users, setUsers] = useState([]);
  const [attendanceMembers, setAttendanceMembers] = useState([]);

  // For “Other” topic
  const [customTopic, setCustomTopic] = useState("");
  const [topicError, setTopicError] = useState("");

  const userWithToken = ApiService.checkLogin;
  console.log("User fetchedxcs-", userWithToken);

  const userState = useAuthState();
  const user = userState.user;
  const user_id = user.id;
  const host_id = user.id; // host = current staff user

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

  const createStaffMeetings = async (e) => {
    e.preventDefault();
    setLoading(true);

    // choose final topic (custom when “Other”)
    const finalTopic = topic === "Other" ? customTopic.trim() : topic;

    // validate when “Other”
    if (topic === "Other" && !finalTopic) {
      setTopicError("Please enter a topic");
      setLoading(false);
      return;
    }

    const userData = {
      topic: finalTopic,
      user_id,
      host_id, // REQUIRED by backend
      date,
      end_time,
      start_time,
      priority,
      description,
      attendance_members: attendanceMembers,
    };

    try {
      const response = await axios.post(Constants.API_PATH + "/bookings", userData);
      const createdBooking = response.data.booking;

      Swal.fire({
        icon: "success",
        text: response.data.message || "Meeting created successfully!",
      });

      if (createdBooking?.id) {
        navigate("/staff_meeting_list"); // Navigate first
        sendMail(createdBooking.id);     // Fire-and-forget
      }
    } catch (error) {
      if (error.response?.status === 422) {
        setValidationError(error.response.data.errors);
      } else {
        Swal.fire({
          icon: "error",
          text: error.response?.data?.message || "Something went wrong!",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // send email using booking id
  const sendMail = async (id) => {
    try {
      const { data } = await axios.get(Constants.API_PATH + "/send-mail/" + id);
      Swal.fire({
        icon: "info",
        text: data.message || "Email sent successfully",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: error.response?.data?.message || "Failed to send email",
      });
    }
  };

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Add New Meeting">
        <hr />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {Object.keys(validationError).length > 0 && (
              <div className="row">
                <div className="col-md-12">
                  <div className="alert alert-danger">
                    <ul className="mb-0">
                      {Object.entries(validationError).map(([key, value]) => (
                        <li key={key}>{value}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* === FORM START === */}
            <Form onSubmit={createStaffMeetings}>
              {/* Topic row */}
              <Grid container spacing={3}>
                {topic === "Other" ? (
                  <>
                    {/* Topic (6) when "Other" */}
                    <Grid item xs={12} md={6}>
                      <FormGroup>
                        <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>
                          Topic
                        </InputLabel>
                        <Select
                          value={topic}
                          onChange={(e) => {
                            const v = e.target.value;
                            setTopic(v);
                            if (v !== "Other") setCustomTopic("");
                          }}
                          fullWidth
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select a Topic</em>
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
                      </FormGroup>
                    </Grid>

                    {/* Enter Topic (6) when "Other" */}
                    <Grid item xs={12} md={6}>
                      <FormGroup>
                        <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>
                          Enter Topic
                        </InputLabel>
                        <CustomTextField
                          fullWidth
                          placeholder="Type your topic"
                          value={customTopic}
                          onChange={(e) => setCustomTopic(e.target.value)}
                          error={Boolean(topic === "Other" && topicError)}
                          helperText={topic === "Other" ? topicError : ""}
                        />
                      </FormGroup>
                    </Grid>
                  </>
                ) : (
                  // Topic full width (12) when not "Other"
                  <Grid item xs={12} md={12}>
                    <FormGroup>
                      <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>
                        Topic
                      </InputLabel>
                      <Select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        fullWidth
                        displayEmpty
                      >
                        <MenuItem value="">
                          <em>Select a Topic</em>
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
                    </FormGroup>
                  </Grid>
                )}
              </Grid>

              {/* Everything below is 6-6 */}
              <Grid container spacing={3} sx={{ mt: 0.5 }}>
                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>Date</InputLabel>
                    <CustomTextField type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                  </FormGroup>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>Start Time</InputLabel>
                    <CustomTextField type="time" value={start_time} onChange={(e) => setStartTime(e.target.value)} />
                  </FormGroup>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>End Time</InputLabel>
                    <CustomTextField type="time" value={end_time} onChange={(e) => setEndTime(e.target.value)} />
                  </FormGroup>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>Priority</InputLabel>
                    <Select
                      value={priority}
                      onChange={(e) => setPriorty(e.target.value)}
                      fullWidth
                      displayEmpty
                    >
                      <MenuItem value="">
                        <em>Select Priority</em>
                      </MenuItem>
                      <MenuItem value="Low">Low</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                    </Select>
                  </FormGroup>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>Description</InputLabel>
                    <CustomTextField
                      type="textarea"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Add a short note…"
                    />
                  </FormGroup>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormGroup>
                    <InputLabel sx={{ fontSize: 14, fontWeight: 600, color: "#1c48c3" }}>
                      Attendance Members
                    </InputLabel>
                    <Select
                      multiple
                      fullWidth
                      value={attendanceMembers}
                      onChange={(e) => setAttendanceMembers(e.target.value)}
                      renderValue={(selected) =>
                        selected
                          .map((id) => users.find((u) => u.id === id)?.name)
                          .filter(Boolean)
                          .join(", ")
                      }
                    >
                      {users.map((u) => (
                        <MenuItem key={u.id} value={u.id}>
                          {u.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormGroup>
                </Grid>
              </Grid>

              {/* Submit */}
              <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} md={6}>
                  <Button variant="contained" color="primary" fullWidth type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save"}
                  </Button>
                </Grid>
              </Grid>
            </Form>
            {/* === FORM END === */}
          </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingCreate;
