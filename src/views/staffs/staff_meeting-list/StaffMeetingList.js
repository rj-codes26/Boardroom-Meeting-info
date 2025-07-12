import React, { useEffect, useState } from "react";
import { Avatar,Chip,Typography, Button,Table,TableRow,TableContainer,Paper} from '@mui/material';
// import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import './style.css'
import { Grid} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';
import { useAuthState } from '../../../Context/context';

const MeetingList = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [bookings, setBookings] = useState([]);
  //user data
  const userState = useAuthState();
  const user = userState.user;
  console.log("User state -",userState);
  console.log("user - ",user);
  
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  // const td = styled(TableCell)(({ theme }) => ({
  //   [`&.${tableCellClasses.head}`]: {
  //     backgroundColor: theme.palette.common.black,
  //     color: theme.palette.common.white,
  //   },
  //   [`&.${tableCellClasses.body}`]: {
  //     fontSize: 14,
  //   },
  // }));
  
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
  
  
const user_id = user.id;
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/booking_by_user/${user_id}`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

 
const handleMomUpload = async (e, bookingId) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('mom_file', file);
  formData.append('booking_id', bookingId);

  try {
    await axios.post(`${Constants.API_PATH}/upload-mom`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    alert('MoM uploaded successfully!');
    fetchBookings(); // Refresh table
  } catch (error) {
    console.error('Upload failed:', error);
    alert('Failed to upload MoM.');
  }
};



  return (
    <PageContainer title="Meeting List" description="This is Meeting List">
      <DashboardCard >
      <Grid item xs={12} lg={12}>
            <Grid container spacing={3}>
              <Grid item xs={12}  lg={4}>
              <Typography variant="h4" mb={1}>Meeting List</Typography>
              </Grid>
              <Grid item xs={12}  lg={4}>
              </Grid>
              <Grid item xs={12}  lg={4}>
              <Button color="primary" variant="contained" size="large" fullWidth component={Link} to="/staff_meeting_create">
              New Meetings
            </Button>
             
            
              </Grid>
            </Grid>
          </Grid>
          <br/>
      <Grid container spacing={2}>
          <Grid item xs={12}>
            
          <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <thead className="thead-color">
            <th>
              <td className="thead-padding">Id</td>
              <td className="thead-padding">Date</td>
              <td className="thead-padding">Start Time</td>
              <td className="thead-padding">End Time</td>
              <td className="thead-padding">Priority</td>
              <td className="thead-padding">Purpose</td>
              <td className="thead-padding">Status</td>
              <td className="thead-padding">MoM Upload</td>
               <td className="thead-padding">MoM Code</td>

              {/* <td className="thead-padding">Change Status</td> */}
            </th>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <StyledTableRow key={booking.id}>
                <td>{++index}</td>
                <td>{booking.date}</td>
                <td>{booking.start_time}</td>
                <td>{booking.end_time}</td>
                <td>
                <Chip
                avatar={<Avatar alt="Natacha" src="/assests/images/profile/user-1.jpg" />}
                label={booking.priority}
                variant="outlined"
              />
               </td>
                <td>{booking.description}</td>
                <td>
                  {booking.status === '0' && <div><span style={{ color: "blue" }}>Pending</span></div>}
                  {booking.status === '1' && <div><span style={{ color: "green" }}>Approved</span></div>}
                  {booking.status === '2' && <div><span style={{ color: "red" }}>Declined</span></div>}
                </td>
                <td>
  {booking.mom_file ? (
    <span style={{ color: 'green' }}>Uploaded</span>
  ) : (
    <>
      <label htmlFor={`mom-upload-${booking.id}`}>
        <Button variant="contained" component="span" size="small">
          Upload
        </Button>
      </label>
      <input
        id={`mom-upload-${booking.id}`}
        type="file"
        style={{ display: 'none' }}
        accept=".pdf,.doc,.docx"
        onChange={(e) => handleMomUpload(e, booking.id)}
      />
    </>
  )}
            </td>
            <td>
              {booking.mom_code ? (
                <span style={{ fontWeight: 'bold', color: '#0c54a0' }}>{booking.mom_code}</span>
              ) : (
                '-'
              )}
            </td>
                {/* <td> */}
                {/* <Button to="/{booking.id}/" variant="outlined" color="primary" component={Link} fullWidth>
                Edit
                </Button> */}
                
                     
                
                {/* </td> */}
              </StyledTableRow>
            ))}
          </tbody>
        </Table>
        </TableContainer>
        <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={bookings.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingList;
