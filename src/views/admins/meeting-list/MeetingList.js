// import React, { useEffect, useState } from "react";
// import { Typography, Button,Chip,TableContainer,Paper,FormGroup,FormControl,Avatar } from '@mui/material';
// import { Select, MenuItem } from '@mui/material';

// import axios from 'axios';
// import Swal from 'sweetalert2'
// import * as Constants from '../../constants/Constants';
// import PageContainer from '../../components/container/PageContainer';
// import DashboardCard from '../../components/shared/DashboardCard';
// import './style.css'
// import { Grid} from '@mui/material';
// import { Link } from "react-router-dom";
// import TablePagination from '@mui/material/TablePagination';
// import * as ObjectUtility from '../utilities/ObjectUtility';
// import * as ArrayUtility from '../utilities/ArrayUtility';

// const MeetingList = () => {
//   const [page, setPage] = React.useState(0);
//   const [rowsPerPage, setRowsPerPage] = React.useState(10);
//   const [bookings, setBookings] = useState([]);
//   const [bookingStatus, setBookingStatus] = useState({});

  
//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(+event.target.value);
//     setPage(0);
//   };
//   // const td = styled(TableCell)(({ theme }) => ({
//   //   [`&.${tableCellClasses.head}`]: {
//   //     backgroundColor: theme.palette.common.black,
//   //     color: theme.palette.common.white,
//   //   },
//   //   [`&.${tableCellClasses.body}`]: {
//   //     fontSize: 10,
//   //   },
//   // }));
  
//   // const tr = styled(tr)(({ theme }) => ({
//   //   '&:nth-of-type(odd)': {
//   //     backgroundColor: theme.palette.action.hover,
//   //   },
//   //   // hide last border
//   //   '&:last-child td, &:last-child th': {
//   //     border: 0,
//   //   },
//   // }));
  


//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/bookings`);
//       setBookings(response.data);
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     }
//   };

//   const updateBookingStatus = async (id) => {
//     try {
//       const userData = { status: ObjectUtility.getValueForKey(bookingStatus,id) };
//       const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
//       Swal.fire({
//         icon: "success",
//         text: response.data.message,
//       });
//       fetchBookings(); // Update the bookings after successful status update
//     } catch (error) {
//       if (error.response.status === 422) {
//         console.error("Validation Error:", error.response.data.errors);
//       } else {
//         console.error("Error updating status:", error.response.data.message);
//       }
//     }
//   };

//   const handleStatusChange = (bookingId,value) => {
//     console.log("Change status for booking id ",bookingId," with value ",value);
//     console.log("Data recevied for booking id ",bookingId, " booking status -", ObjectUtility.setKeyValue(bookingStatus,bookingId,value) )
//     setBookingStatus(ObjectUtility.setKeyValue(bookingStatus,bookingId,value));
//   };

//   // send email 

//   const sendMail = async (id) => {
//     await axios.get(Constants.API_PATH + '/send-mail/'+id).then(({ data }) => {
//       Swal.fire({
//         icon: "success",
//         text: data.message
//       })
//       fetchBookings()
//     }).catch(({ response: { data } }) => {
//       Swal.fire({
//         text: data.message,
//         icon: "error"
//       })
//     })
//   }

//   const getStatusValueForSelect = (bookingId)=>{
//    if(bookings.length>0){
//     console.log("Start Status value for booking id",bookingId);
//    let statusValue = ObjectUtility.getValueForKey(bookingStatus,bookingId);

//    console.log("Status value 1",statusValue);
//    if(statusValue === undefined){
//     console.log("Status value 2",ObjectUtility.getValueForKey(bookings,bookingId));
//     let requiredBookings = ArrayUtility.findObjectsByValue(bookings,"id",bookingId);
//     let result = ArrayUtility.getFirstElement(requiredBookings);
//     if(result!=null){
//       statusValue = result.status;
//     }
//     else{
//       statusValue = "";
//     }
//    }
//    console.log("Status value 3",statusValue);
//    return statusValue;
//   }
//   console.log("Status value 4","");
//   console.log("Ending status vlaue for booking id",bookingId);
//   return "";
//   }


//   return (
//     <PageContainer title="Meeting List" description="This is Meeting List">
//       <DashboardCard >
//       <Grid item xs={12} lg={12}>
//             <Grid container spacing={3}>
//               <Grid item xs={12}  lg={4}>
//               <Typography variant="h4" mb={1}>Meeting List</Typography>
//               </Grid>
//               <Grid item xs={12}  lg={4}>
//               </Grid>
//               <Grid item xs={12}  lg={4}>
//               <Button color="primary" variant="contained" size="large" fullWidth component={Link} to="/meeting_create">
//               New Meetings
//             </Button>
             
            
//               </Grid>
//             </Grid>
//           </Grid>
//           <br/>
//       <Grid container spacing={2}>
//           <Grid item xs={12}>
            
//           <TableContainer component={Paper}>
//         <table >
//           <thead className="thead-color">
//             <tr>
//               <td className="thead-padding">Id</td>
//               <td className="thead-padding">Topic</td>
//               <td className="thead-padding">User Name</td>
//               <td className="thead-padding">Host Name</td>
//               <td className="thead-padding">Date</td>
//               <td className="thead-padding">Start Time</td>
//               <td className="thead-padding">End Time</td>
//               <td className="thead-padding">Priority</td>
//               <td className="thead-padding">Purpose</td>
//               <td className="thead-padding">Status</td>
//               <td className="thead-padding">Action</td>
//               <td className="thead-padding">Change Status</td>
             
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking, index) => (
//               <tr key={booking.id}>
//                 <td>{++index}</td>
//                 <td>{booking.topic}</td>
//                 <td>  <Chip
//                 avatar={<Avatar alt="Natacha" src="/assets/images/profile/user-1.jpg" />}
//                 label={booking.users.name}
//                 variant="outlined"
//               />


//                 </td>
//                 <td>{booking.host_name}</td>
//                 <td>{booking.date}</td>
//                 <td>{booking.start_time}</td>
//                 <td>{booking.end_time}</td>
//                 <td>{booking.priority}</td>
//                 <td>{booking.description}</td>
//                 <td>
//                   {booking.status === '0' && <div><span style={{ color: "blue",background: "#a6b9f1",borderRadius:"100px",padding: "5px 5px 5px 5px" }}>Pending</span></div>}
//                   {booking.status === '1' && <div><span style={{ color: "green" ,background: "#2bd919",borderRadius:"100px",padding: "5px 5px 5px 5px"}}>Approved</span></div>}
//                   {booking.status === '2' && <div><span style={{ color: "red", background: "#ffd5d1",borderRadius:"100px",padding: "5px 5px 5px 5px"}}>Declined</span></div>}
//                 </td>
//                 <td> 
//                  <Button to={`/meeting_edit/${booking.id}`} variant="outlined" color="primary" component={Link} fullWidth>
//                   Edit
//                 </Button>
                
                     
                
//                </td> 
//                 <td>
              
//                 <FormGroup key={booking.id}>

//                 <FormControl >
//                 <tr>
//                       <td> 
//                       <Select value={getStatusValueForSelect(booking.id)} onChange={(e)=>handleStatusChange(booking.id,e.target.value)} style={{width:"85px",height:"37px"}}>
//                         <MenuItem  value="" >Select Status</MenuItem>
//                         <MenuItem  value="0">Pending</MenuItem>
//                         <MenuItem  value="1">Approved</MenuItem>
//                         <MenuItem  value="2">Declined</MenuItem>
//                       </Select>
                     
//                       </td> 
//                         <td> 
//                         <div className="col-md-6" style={{width:"135px"}}> 
//                         <Button color="primary" variant="contained" onClick={() => {updateBookingStatus(booking.id);sendMail(booking.id) }}>Update Status</Button>

//                           {/* <Button color="primary" variant="contained" onclick={()=>sendMail(booking.id)} onClick={() => updateBookingStatus(booking.id)}>Update Status</Button> */}
//                         </div>
//                         </td> 
//                     </tr>
//                  </FormControl>

//                   </FormGroup>
                 
//                 </td>
                
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         </TableContainer>
//         <TablePagination
//         rowsPerPageOptions={[10, 25, 100]}
//         component="div"
//         count={bookings.length}
//         rowsPerPage={rowsPerPage}
//         page={page}
//         onPageChange={handleChangePage}
//         onRowsPerPageChange={handleChangeRowsPerPage}
//       />
//         </Grid>
//         </Grid>
//       </DashboardCard>
//     </PageContainer>
//   );
// };

// export default MeetingList;

import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import { Link } from "react-router-dom";
import * as ObjectUtility from "../../utilities/ObjectUtility";
import * as ArrayUtility from "../../utilities/ArrayUtility";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { Button} from '@mui/material';

const MeetingList = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bookings, setBookings] = useState([]);
  const [bookingStatus, setBookingStatus] = useState({});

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
      const userData = { status: ObjectUtility.getValueForKey(bookingStatus, id) };
      const response = await axios.patch(`${Constants.API_PATH}/bookings/${id}`, userData);
      Swal.fire({
        icon: "success",
        text: response.data.message,
      });
      fetchBookings();
    } catch (error) {
      if (error.response.status === 422) {
        console.error("Validation Error:", error.response.data.errors);
      } else {
        console.error("Error updating status:", error.response.data.message);
      }
    }
  };

  const handleStatusChange = (bookingId, value) => {
    setBookingStatus(ObjectUtility.setKeyValue(bookingStatus, bookingId, value));
  };

  const sendMail = async (id) => {
    await axios.get(Constants.API_PATH + "/send-mail/" + id).then(({ data }) => {
      Swal.fire({ icon: "success", text: data.message });
      fetchBookings();
    }).catch(({ response: { data } }) => {
      Swal.fire({ text: data.message, icon: "error" });
    });
  };

  const getStatusValueForSelect = (bookingId) => {
    let statusValue = ObjectUtility.getValueForKey(bookingStatus, bookingId);
    if (statusValue === undefined) {
      let requiredBookings = ArrayUtility.findObjectsByValue(bookings, "id", bookingId);
      let result = ArrayUtility.getFirstElement(requiredBookings);
      statusValue = result ? result.status : "";
    }
    return statusValue;
  };

  const paginatedBookings = bookings.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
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
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Meeting List</h2>
        <Link to="/meeting_create" className="btn btn-primary">New Meetings</Link>
      </div>
    <div className="table-responsive">
  <table className="table table-striped table-hover align-middle text-center">
    <thead className="table-primary sticky-top">
      <tr>
        <th>#</th>
        <th>Topic</th>
        <th>User</th>
        <th>Host</th>
        <th>Date</th>
        <th>Start</th>
        <th>End</th>
        <th>Priority</th>
        <th>Purpose</th>
        <th>Status</th>
        <th>Actions</th>
        <th>MoM Upload</th>
        <th>MoM Code</th>
      </tr>
    </thead>
    <tbody>
      {paginatedBookings.map((booking, index) => (
        <tr key={booking.id}>
          <td>{page * rowsPerPage + index + 1}</td>
          <td className="text-start">{booking.topic}</td>
          <td>{booking.users.name}</td>
          <td>{booking.host_name}</td>
          <td>{booking.date}</td>
          <td>{booking.start_time}</td>
          <td>{booking.end_time}</td>
          <td>
            <span className={`badge ${booking.priority === 'High' ? 'bg-danger' : booking.priority === 'Medium' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
              {booking.priority}
            </span>
          </td>
          <td className="text-start">{booking.description}</td>
          <td>
            <span className={`badge ${booking.status === '1' ? 'bg-success' : booking.status === '2' ? 'bg-danger' : 'bg-info text-dark'}`}>
              {booking.status === '0' ? 'Pending' : booking.status === '1' ? 'Approved' : 'Declined'}
            </span>
          </td>
          <td>
          <td>
  <div className="d-flex flex-column gap-1">
    <Link
      to={`/meeting_edit/${booking.id}`}
      className="btn btn-sm btn-outline-secondary"
      title="Edit this meeting"
    >
      ✏️ Edit
    </Link>

    <div className="input-group input-group-sm">
      <select
        className="form-select"
        value={getStatusValueForSelect(booking.id)}
        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
      >
        <option value="">Status</option>
        <option value="0">Pending</option>
        <option value="1">Approved</option>
        <option value="2">Declined</option>
      </select>
      <button
        className="btn btn-success"
        onClick={() => {
          updateBookingStatus(booking.id);
          sendMail(booking.id);
        }}
        title="Update status and send mail"
      >
        ✅
      </button>
    </div>
  </div>
</td>

          </td>
          <td>
            {booking.mom_file ? (
              <span className="text-success fw-bold">Uploaded</span>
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
              <span className="text-primary fw-bold">{booking.mom_code}</span>
            ) : (
              "-"
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      <div className="d-flex justify-content-between">
        <div>
          <select value={rowsPerPage} className="form-select form-select-sm" onChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}>
            {[10, 25, 100].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <button className="btn btn-sm btn-secondary me-2" disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous</button>
          <button className="btn btn-sm btn-secondary" disabled={(page + 1) * rowsPerPage >= bookings.length} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default MeetingList;

