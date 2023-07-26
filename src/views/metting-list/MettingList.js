import React, { useEffect, useState } from "react";
import { Box, Button } from '@mui/material';
import { Select, MenuItem } from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../constants/Constants';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import './style.css'
import { Grid} from '@mui/material';

const MettingList = () => {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const updateBookingStatus = async (id) => {
    try {
      const userData = { status: status };
      const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
      Swal.fire({
        icon: "success",
        text: response.data.message,
      });
      fetchBookings(); // Update the bookings after successful status update
    } catch (error) {
      if (error.response.status === 422) {
        console.error("Validation Error:", error.response.data.errors);
      } else {
        console.error("Error updating status:", error.response.data.message);
      }
    }
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
  };

  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard title="Meeting List">
      <Grid container spacing={2}>
          <Grid item xs={12}>
      <div className="table-responsive">
              <table className="table table-bordered mb-0 text-center table-striped table-hover">
          <thead className="thead-color">
            <tr>
              <th className="thead-padding">Id</th>
              <th className="thead-padding">User Name</th>
              <th className="thead-padding">Date</th>
              <th className="thead-padding">Start Time</th>
              <th className="thead-padding">End Time</th>
              <th className="thead-padding">Priority</th>
              <th className="thead-padding">Purpose</th>
              <th className="thead-padding">Status</th>
              <th className="thead-padding">Change Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking.id}>
                <td>{++index}</td>
                <td>{booking.users.name}</td>
                <td>{booking.date}</td>
                <td>{booking.start_time}</td>
                <td>{booking.end_time}</td>
                <td>{booking.priority}</td>
                <td>{booking.description}</td>
                <td>
                  {booking.status === '0' && <div><span style={{ color: "blue" }}>Pending</span></div>}
                  {booking.status === '1' && <div><span style={{ color: "green" }}>Approved</span></div>}
                  {booking.status === '2' && <div><span style={{ color: "red" }}>Declined</span></div>}
                </td>
                <td>
                  <div className="row">
                    <div className="col-md-6">
                      <Select value={status} onChange={handleStatusChange}>
                        <MenuItem value="">Select Status</MenuItem>
                        <MenuItem value="0">Pending</MenuItem>
                        <MenuItem value="1">Approved</MenuItem>
                        <MenuItem value="2">Declined</MenuItem>
                      </Select>
                    </div>
                    <div className="col-md-6">
                      <Button onClick={() => updateBookingStatus(booking.id)}>Update Status</Button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MettingList;
