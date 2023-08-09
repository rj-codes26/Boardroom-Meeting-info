import React, { useEffect, useState } from "react";
import { Typography, Button,Table,TableBody,TableHead,TableRow,Chip,TableContainer,Paper,FormGroup,FormControl,Avatar } from '@mui/material';
import { Select, MenuItem } from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../constants/Constants';
import PageContainer from '../../components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import './style.css'
import { Grid} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';
import * as ObjectUtility from '../utilities/ObjectUtility';
import * as ArrayUtility from '../utilities/ArrayUtility';

const MeetingList = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [bookings, setBookings] = useState([]);
  const [bookingStatus, setBookingStatus] = useState({});

  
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
      const userData = { status: ObjectUtility.getValueForKey(bookingStatus,id) };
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

  const handleStatusChange = (bookingId,value) => {
    console.log("Change status for booking id ",bookingId," with value ",value);
    console.log("Data recevied for booking id ",bookingId, " booking status -", ObjectUtility.setKeyValue(bookingStatus,bookingId,value) )
    setBookingStatus(ObjectUtility.setKeyValue(bookingStatus,bookingId,value));
  };

  // send email 

  const sendMail = async (id) => {
    await axios.get(Constants.API_PATH + '/send-mail/'+id).then(({ data }) => {
      Swal.fire({
        icon: "success",
        text: data.message
      })
      fetchBookings()
    }).catch(({ response: { data } }) => {
      Swal.fire({
        text: data.message,
        icon: "error"
      })
    })
  }

  const getStatusValueForSelect = (bookingId)=>{
   if(bookings.length>0){
    console.log("Start Status value for booking id",bookingId);
   let statusValue = ObjectUtility.getValueForKey(bookingStatus,bookingId);

   console.log("Status value 1",statusValue);
   if(statusValue === undefined){
    console.log("Status value 2",ObjectUtility.getValueForKey(bookings,bookingId));
    let requiredBookings = ArrayUtility.findObjectsByValue(bookings,"id",bookingId);
    let result = ArrayUtility.getFirstElement(requiredBookings);
    if(result!=null){
      statusValue = result.status;
    }
    else{
      statusValue = "";
    }
   }
   console.log("Status value 3",statusValue);
   return statusValue;
  }
  console.log("Status value 4","");
  console.log("Ending status vlaue for booking id",bookingId);
  return "";
  }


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
              <Button color="primary" variant="contained" size="large" fullWidth component={Link} to="/meeting_create">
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
              <StyledTableCell className="thead-padding">Topic</StyledTableCell>
              <StyledTableCell className="thead-padding">User Name</StyledTableCell>
              <StyledTableCell className="thead-padding">Host Name</StyledTableCell>
              <StyledTableCell className="thead-padding">Date</StyledTableCell>
              <StyledTableCell className="thead-padding">Start Time</StyledTableCell>
              <StyledTableCell className="thead-padding">End Time</StyledTableCell>
              <StyledTableCell className="thead-padding">Priority</StyledTableCell>
              <StyledTableCell className="thead-padding">Purpose</StyledTableCell>
              <StyledTableCell className="thead-padding">Status</StyledTableCell>
              <StyledTableCell className="thead-padding">Action</StyledTableCell>
              <StyledTableCell className="thead-padding">Change Status</StyledTableCell>
             
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking, index) => (
              <StyledTableRow key={booking.id}>
                <StyledTableCell>{++index}</StyledTableCell>
                <StyledTableCell>{booking.topic}</StyledTableCell>
                <StyledTableCell>  <Chip
                avatar={<Avatar alt="Natacha" src="/assets/images/profile/user-1.jpg" />}
                label={booking.users.name}
                variant="outlined"
              />


                </StyledTableCell>
                <StyledTableCell>{booking.host_name}</StyledTableCell>
                <StyledTableCell>{booking.date}</StyledTableCell>
                <StyledTableCell>{booking.start_time}</StyledTableCell>
                <StyledTableCell>{booking.end_time}</StyledTableCell>
                <StyledTableCell>{booking.priority}</StyledTableCell>
                <StyledTableCell>{booking.description}</StyledTableCell>
                <StyledTableCell>
                  {booking.status === '0' && <div><span style={{ color: "blue",background: "#a6b9f1",borderRadius:"100px",padding: "5px 5px 5px 5px" }}>Pending</span></div>}
                  {booking.status === '1' && <div><span style={{ color: "green" ,background: "#2bd919",borderRadius:"100px",padding: "5px 5px 5px 5px"}}>Approved</span></div>}
                  {booking.status === '2' && <div><span style={{ color: "red", background: "#ffd5d1",borderRadius:"100px",padding: "5px 5px 5px 5px"}}>Declined</span></div>}
                </StyledTableCell>
                <StyledTableCell> 
                 <Button to={`/meeting_edit/${booking.id}`} variant="outlined" color="primary" component={Link} fullWidth>
                  Edit
                </Button>
                
                     
                
               </StyledTableCell> 
                <StyledTableCell>
              
                <FormGroup key={booking.id}>

                <FormControl >
                <StyledTableRow>
                      <StyledTableCell> 
                      <Select value={getStatusValueForSelect(booking.id)} onChange={(e)=>handleStatusChange(booking.id,e.target.value)} style={{width:"85px",height:"37px"}}>
                        <MenuItem  value="" >Select Status</MenuItem>
                        <MenuItem  value="0">Pending</MenuItem>
                        <MenuItem  value="1">Approved</MenuItem>
                        <MenuItem  value="2">Declined</MenuItem>
                      </Select>
                     
                      </StyledTableCell> 
                        <StyledTableCell> 
                        <div className="col-md-6" style={{width:"135px"}}> 
                        <Button color="primary" variant="contained" onClick={() => {updateBookingStatus(booking.id);sendMail(booking.id) }}>Update Status</Button>

                          {/* <Button color="primary" variant="contained" onclick={()=>sendMail(booking.id)} onClick={() => updateBookingStatus(booking.id)}>Update Status</Button> */}
                        </div>
                        </StyledTableCell> 
                    </StyledTableRow>
                 </FormControl>

                  </FormGroup>
                 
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

export default MeetingList;
