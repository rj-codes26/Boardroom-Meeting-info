import React, { useEffect, useState } from "react";
import { Box,Typography, Button,Table,TableBody,TableHead,TableRow,TableContainer,Paper,StyledTableCell,FormGroup,FormControl } from '@mui/material';
import { Select, MenuItem } from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import './style.css'
import { Grid} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';
import * as ApiService from '../../../service/ApiService';
import { useAuthState } from '../../../Context/context';

const MettingList = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const userWithToken = ApiService.checkLogin;
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('');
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
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));
  
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
  
  
const user_id = 2;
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
              <Button color="primary" variant="contained" size="large" fullWidth component={Link} to="/staff_metting_create">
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
          <TableHead className="thead-color">
            <TableRow>
              <StyledTableCell className="thead-padding">Id</StyledTableCell>
              <StyledTableCell className="thead-padding">User Name</StyledTableCell>
              <StyledTableCell className="thead-padding">Date</StyledTableCell>
              <StyledTableCell className="thead-padding">Start Time</StyledTableCell>
              <StyledTableCell className="thead-padding">End Time</StyledTableCell>
              <StyledTableCell className="thead-padding">Priority</StyledTableCell>
              <StyledTableCell className="thead-padding">Purpose</StyledTableCell>
              <StyledTableCell className="thead-padding">Status</StyledTableCell>
              <StyledTableCell className="thead-padding">Change Status</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking, index) => (
              <StyledTableRow key={booking.id}>
                <StyledTableCell>{++index}</StyledTableCell>
                <StyledTableCell>{booking.users.name}</StyledTableCell>
                <StyledTableCell>{booking.date}</StyledTableCell>
                <StyledTableCell>{booking.start_time}</StyledTableCell>
                <StyledTableCell>{booking.end_time}</StyledTableCell>
                <StyledTableCell>{booking.priority}</StyledTableCell>
                <StyledTableCell>{booking.description}</StyledTableCell>
                <StyledTableCell>
                  {booking.status === '0' && <div><span style={{ color: "blue" }}>Pending</span></div>}
                  {booking.status === '1' && <div><span style={{ color: "green" }}>Approved</span></div>}
                  {booking.status === '2' && <div><span style={{ color: "red" }}>Declined</span></div>}
                </StyledTableCell>
                <StyledTableCell>
                <Button to="/{booking.id}/" variant="outlined" color="primary" component={Link} fullWidth>
                Edit
                </Button>
                
                     
                
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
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

export default MettingList;
