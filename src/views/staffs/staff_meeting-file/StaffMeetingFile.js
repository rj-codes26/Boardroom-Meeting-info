// import React, { useEffect, useState } from "react";
// import {
//   InputLabel,
//   Typography,
//   Table,
//   TableBody,
//   TableHead,
//   TableRow,
//   Chip,
//   TableContainer,
//   Paper,
//   Avatar,
//   FormGroup,
//   Button,
//   Box,
// } from "@mui/material";
// import PageContainer from "../../../components/container/PageContainer";
// import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
// import DashboardCard from "../../../components/shared/DashboardCard";
// import * as ApiService from "../../../service/ApiService";
// import * as Constants from "../../../constants/Constants";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { Grid } from "@mui/material";
// import Form from "react-bootstrap/Form";
// import TablePagination from "@mui/material/TablePagination";
// import TableCell, { tableCellClasses } from "@mui/material/TableCell";
// import { styled } from "@mui/material/styles";
// import { MenuItem } from "@mui/material";
// import Select from "@mui/material/Select";
// import Modal from "@mui/material/Modal";
// import DialogActions from '@mui/material/DialogActions';
// import { useAuthState } from '../../../Context/context';

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: 400,
//   bgcolor: "background.paper",
//   border: "2px solid #000",
//   boxShadow: 24,
//   p: 4,
// };

// const MeetingFileUpload = () => {
  
//   const [editOpen, setEditOpen] = useState(false);
//   const [page, setPage] = React.useState(0);
//   const [rowsPerPage, setRowsPerPage] = React.useState(10);
//   const [open, setOpen] = React.useState(false);
//   const handleOpen = () => setOpen(true);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [booking_id, setBookingId] = useState(null);
//   const [, setValidationError] = useState({});
//   const userWithToken = ApiService.checkLogin();
//   console.log("User fetched -", userWithToken);
//   const [bookings, setBookings] = useState([]);
//   const [edits,setEditGetFile]=useState([])
//   const[files,setGetFile]=useState([])

// // Get Current user Id
//   const userState = useAuthState();
//   const user = userState.user;

//   useEffect(() => {
//     fetchGetFIle();
//     fetchBookings();
//     fetchEditGetFIle();
//   }, []);

// // Edit Modal Option Button Click Action

// const handleEditButtonClick = (bookingId) => {
//   fetchEditGetFIle(bookingId);
//   setEditOpen(true);
// };

//   const handleEditFieldChange = (event, fieldName) => {
//     // Update the editItem state with the new field value
//     setEditGetFile(prevState => ({
//       ...prevState,
//       [fieldName]: event.target.value,
//     }));
//   };
//   const updateFIle= async (e) => {
//     e.preventDefault();
//     event.preventDefault();
//     console.log("asasa", selectedFile);
//     const editItem2 = {
//       // user_id:user_id,
//       selectedFile: selectedFile,
//       user_id: user_id,
//       booking_id: booking_id,
//     };
//     try {
//       const response = await axios.put(`${Constants.API_PATH}/update-file/${bookingId}`, editItem2);
  
//       // Show success message
//       Swal.fire({
//         icon: "success",
//         text: response.data.message,
//       });
  
//       // Close the edit modal and refresh the data
//       setEditOpen(false);
//       // fetchGetFile();
//     } catch (error) {
//       // Show error message
//       Swal.fire({
//         text: error.response ? error.response.data.message : "An error occurred while updating the data.",
//         icon: "error",
//       });
//     }
//   };
  
//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(+event.target.value);
//     setPage(0);
//   };
//   const StyledTableCell = styled(TableCell)(({ theme }) => ({
//     [`&.${tableCellClasses.head}`]: {
//       backgroundColor: theme.palette.common.black,
//       color: theme.palette.common.white,
//     },
//     [`&.${tableCellClasses.body}`]: {
//       fontSize: 14,
//     },
//   }));
//   const StyledTableRow = styled(TableRow)(({ theme }) => ({
//     "&:nth-of-type(odd)": {
//       backgroundColor: theme.palette.action.hover,
//     },
//     // hide last border
//     "&:last-child td, &:last-child th": {
//       border: 0,
//     },
//   }));
  
//   const user_id = user.id
//   const fetchBookings = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/bookings_by_user_id/${user_id}`);
//       setBookings(response.data);
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     }
//   };



//   const fetchGetFIle = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/get_file_by_user_id/${user_id}`);
//       setGetFile(response.data);
//       if (response.status === 200) {
//         // const pptFilePath = response.data.file;
//         // const pptFileUrl = `http://3.108.66.9/storage/uploadedFiles/${pptFilePath}`;
//         // setPptUrl(pptFileUrl);
//       } else {
//         console.error("Error fetching the PowerPoint file.");
//       }
//     } catch (error) {
//       console.error("Error fetching the PowerPoint file:", error);
//     }
//   };

//   const fetchEditGetFIle = async (bookingId) => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/upload_file/${user_id}`);
//       setEditGetFile(response.data);
//       if (response.status === 200) {
//         // const pptFilePath = response.data.file;
//         // const pptFileUrl = `http://3.108.66.9/storage/uploadedFiles/${pptFilePath}`;
//         // setPptUrl(pptFileUrl);
//       } else {
//         console.error("Error fetching the PowerPoint file.");
//       }
//     } catch (error) {
//       console.error("Error fetching the PowerPoint file:", error);
//     }
//   };
 
//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     console.log("asasa", selectedFile);
//     const userData = {
//       // user_id:user_id,
//       selectedFile: selectedFile,
//       user_id: user_id,
//       booking_id: booking_id,
//     };
//     console.log("Form", userData);
//     try {
//       const response = await axios.post(Constants.API_PATH + "/save-file", userData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       Swal.fire({
//         icon: "success",
//         text: response.data.message,
//       });
  
//       // Close the modal after successful upload
//       fetchGetFIle();
//       handleClose();
//     } catch (error) {
//       if (error.response && error.response.status === 422) {
//         setValidationError(error.response.data.errors);
//       } else {
//         Swal.fire({
//           text: error.response ? error.response.data.message : "An error occurred while uploading the file.",
//           icon: "error",
//         });
//       }
//     }
//   };
//   const handleFileSelect = (event) => {
//     // console.log("hh",event.target.files[0])
//     setSelectedFile(event.target.files[0]);
//   };

  
//   const handleClose = () => {
//     setOpen(false);
//   };

//   return (
//     <PageContainer title="Meeting File" description="This is a Sample page">
//       <DashboardCard title="">
//         <Typography></Typography>
//         <Grid item xs={12} lg={12}>
//             <Grid container spacing={3}>
//               <Grid item xs={12}  lg={4}>
//               <Typography variant="h4" mb={1}>Meeting List</Typography>
//               </Grid>
//               <Grid item xs={12}  lg={4}>
//               </Grid>
//               <Grid item xs={12}  lg={4}>
//               <Button  color="primary" variant="contained" size="large" fullWidth onClick={handleOpen}>Open modal</Button>
              
//              </Grid>
//              </Grid>
//              </Grid>
//              <br/>  <br /><br />
//              <Grid item xs={12} lg={12}>
//             <Grid container spacing={3}>
           
//            {/* create file modal code */}
//             <Modal
//               open={open}
//               onClose={handleClose}
//               aria-labelledby="modal-modal-title"
//               aria-describedby="modal-modal-description"
//             >
//               <Grid container spacing={2}>
//                 <Grid item xs={12}>
//                   <Box sx={style}>
//                     <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>File</InputLabel>
//                     <Form onSubmit={handleSubmit}>
//                       <CustomTextField type="file" onChange={handleFileSelect} />

//                       <FormGroup controlId="Status">
//                         <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Meeting Record</InputLabel>
//                         <Select name="{booking_id}" onChange={(event) => { setBookingId(event.target.value) }}>
//                           {bookings.map((booking) => (
//                             <MenuItem key={booking.id} value={booking.id}>{booking.topic} | {booking.date} | {booking.users.name}</MenuItem>
//                           ))}
//                         </Select>
//                       </FormGroup>
//                       <br />
                     
                      
//                       <input type="submit" value="Upload File" />
//                     </Form>
//                     <DialogActions>
//                     <Button onClick={handleClose}>Close</Button>
//                   </DialogActions>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Modal>
//             {/* end create file modal code */}
//             {/* update file modal code */}
//             <Modal
//               open={editOpen}
//               onClose={() => setEditOpen(false)}
//               aria-labelledby="modal-modal-title"
//               aria-describedby="modal-modal-description"
//             >
//               <Grid container spacing={2}>
//                 <Grid item xs={12}>
//                   <Box sx={style}>
//                     <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Edit File</InputLabel>
//                     <Form onSubmit={updateFIle}>
//                       <CustomTextField type="file" onChange={handleEditFieldChange} />

//                       <FormGroup controlId="Status">
//                         <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Meeting Record</InputLabel>
//                         <Select name="{booking_id}" onChange={(event) => { setBookingId(event.target.value) }}>
//                           {bookings.map((booking) => (
//                             <MenuItem key={edits.id} value={booking.id}>{booking.topic} | {booking.date} | {booking.users.name}</MenuItem>
//                           ))}
//                         </Select>
//                       </FormGroup>
//                       <br />
                     
                      
//                      <Button variant="contained" color="primary">Save Changes</Button>
//                     </Form>
//                     <DialogActions>
//                     <Button onClick={handleClose}>Close</Button>
//                   </DialogActions>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Modal>
//             {/* upload file modal code */}
//             <TableContainer component={Paper}>
//               <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                 <TableHead className="thead-color">
//                   <TableRow>
//                     <StyledTableCell className="thead-padding">Id</StyledTableCell>
//                     <StyledTableCell className="thead-padding">User Name</StyledTableCell>
//                     <StyledTableCell className="thead-padding">Booking Name</StyledTableCell>
//                     <StyledTableCell className="thead-padding">Passcode</StyledTableCell>
//                     <StyledTableCell className="thead-padding">File</StyledTableCell>
//                     <StyledTableCell className="thead-padding">Action</StyledTableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {files.map((booking, index) => (
//                     <StyledTableRow key={booking.id}>
//                       <StyledTableCell>{++index}</StyledTableCell>
//                       <StyledTableCell>
//                         <Chip
//                           avatar={<Avatar alt="Natacha" src="/assets/images/profile/user-1.jpg" />}
//                           label={booking.users.name}
//                           variant="outlined"
//                         />
//                       </StyledTableCell>
//                       <StyledTableCell>{booking.bookings.topic}</StyledTableCell>
//                       <StyledTableCell>{booking.passcode}</StyledTableCell>
//                       <StyledTableCell> 
//                       {booking.file ? ( // Check if the file is available before rendering the preview
//                       <iframe
//                         title="PowerPoint Presentation"
//                         src={`https://docs.google.com/gview?url=${encodeURIComponent("http://3.108.66.9/storage/uploadedFiles/"+booking.file)}&embedded=true`}
//                         width="100%"
//                         height="100px"
//                       />
//                     ) : (
//                       <p>File not available</p>
//                     )}

//                       </StyledTableCell>
//                       <StyledTableCell> 
//                       <StyledTableCell> 
//                       <Button variant="outlined" color="primary" onClick={() => handleEditButtonClick(booking.id)}>Edit</Button>
//                     </StyledTableCell>

//                  {/* <Button to={`/staff_meeting_file_edit/${booking.id}`} variant="outlined" color="primary" component={Link} fullWidth>
//                   Edit
//                 </Button> */}
                
                     
                
//                </StyledTableCell> 

//                     </StyledTableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//             <TablePagination
//               rowsPerPageOptions={[10, 25, 100]}
//               component="div"
//               count={files.length}
//               rowsPerPage={rowsPerPage}
//               page={page}
//               onPageChange={handleChangePage}
//               onRowsPerPageChange={handleChangeRowsPerPage}
//             />
//           </Grid>
//         </Grid>
//       </DashboardCard>
//     </PageContainer>
//   );
// };

// export default MeetingFileUpload;




import React, { useEffect, useState } from "react";
import {
  InputLabel,
  Typography,
  Table,
  TableBody,
  TableHead,
  TableRow,
  Chip,
  TableContainer,
  Paper,
  Avatar,
  FormGroup,
  Button,
  Box,
} from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import DashboardCard from "../../../components/shared/DashboardCard";
import * as ApiService from "../../../service/ApiService";
import * as Constants from "../../../constants/Constants";
import axios from "axios";
import Swal from "sweetalert2";
import { Grid } from "@mui/material";
import Form from "react-bootstrap/Form";
import TablePagination from "@mui/material/TablePagination";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import { styled } from "@mui/material/styles";
import { MenuItem } from "@mui/material";
import Select from "@mui/material/Select";
import Modal from "@mui/material/Modal";
import DialogActions from "@mui/material/DialogActions";
import { useAuthState } from "../../../Context/context";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const MeetingFileUpload = () => {
  const [editOpen, setEditOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [booking_id, setBookingId] = useState(null);
  const [, setValidationError] = useState({});
  const userWithToken = ApiService.checkLogin();
  console.log("User fetched -", userWithToken);
  const [bookings, setBookings] = useState([]);
  const [edits, setEditGetFile] = useState([]);
  const [files, setGetFile] = useState([]);

  // Get Current user Id
  const userState = useAuthState();
  const user = userState.user;

  useEffect(() => {
    fetchGetFile();
    fetchBookings();
    fetchEditGetFile();
  }, []);

  // Edit Modal Option Button Click Action
  const handleEditButtonClick = (bookingId) => {
    fetchEditGetFile(bookingId);
    setEditOpen(true);
  };

  const handleEditFieldChange = (event, fieldName) => {
    // Update the editItem state with the new field value
    setEditGetFile((prevState) => ({
      ...prevState,
      [fieldName]: event.target.value,
    }));
  };

  const updateFile = async (event) => {
    event.preventDefault();
    console.log("asasa", selectedFile);
    const editItem2 = {
      // user_id:user_id,
      selectedFile: selectedFile,
      user_id: user.id, // Changed 'user_id' to 'user.id'
      booking_id: booking_id || edits.booking_id,
    };
    try {
      const response = await axios.put(
        `${Constants.API_PATH}/update-file/${booking_id}`,
        editItem2
      );

      // Show success message
      Swal.fire({
        icon: "success",
        text: response.data.message,
      });

      // Close the edit modal and refresh the data
      setEditOpen(false);
      // fetchGetFile();
    } catch (error) {
      // Show error message
      Swal.fire({
        text: error.response
          ? error.response.data.message
          : "An error occurred while updating the data.",
        icon: "error",
      });
    }
  };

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
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  const user_id = user.id; // Changed 'user_id' to 'user.id'

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        `${Constants.API_PATH}/bookings_by_user_id/${user_id}`
      );
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const fetchGetFile = async () => {
    try {
      const response = await axios.get(
        `${Constants.API_PATH}/get_file_by_user_id/${user_id}`
      );
      setGetFile(response.data);
      if (response.status === 200) {
        // const pptFilePath = response.data.file;
        // const pptFileUrl = `http://3.108.66.9/storage/uploadedFiles/${pptFilePath}`;
        // setPptUrl(pptFileUrl);
      } else {
        console.error("Error fetching the PowerPoint file.");
      }
    } catch (error) {
      console.error("Error fetching the PowerPoint file:", error);
    }
  };

  const fetchEditGetFile = async (bookingId) => {
    try {
      const response = await axios.get(
        `${Constants.API_PATH}/update-file/${bookingId}`
      );
      setEditGetFile(response.data);
      if (response.status === 200) {
        // const pptFilePath = response.data.file;
        // const pptFileUrl = `http://3.108.66.9/storage/uploadedFiles/${pptFilePath}`;
        // setPptUrl(pptFileUrl);
      } else {
        console.error("Error fetching the PowerPoint file.");
      }
    } catch (error) {
      console.error("Error fetching the PowerPoint file:", error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("asasa", selectedFile);
    const userData = {
      // user_id:user_id,
      selectedFile: selectedFile,
      user_id: user_id,
      booking_id: booking_id,
    };
    console.log("Form", userData);
    try {
      const response = await axios.post(
        Constants.API_PATH + "/save-file",
        userData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      Swal.fire({
        icon: "success",
        text: response.data.message,
      });

      // Close the modal after successful upload
      fetchGetFile();
      handleClose();
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setValidationError(error.response.data.errors);
      } else {
        Swal.fire({
          text: error.response
            ? error.response.data.message
            : "An error occurred while uploading the file.",
          icon: "error",
        });
      }
    }
  };

  const handleFileSelect = (event) => {
    // console.log("hh",event.target.files[0])
    setSelectedFile(event.target.files[0]);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <PageContainer title="Meeting File" description="This is a Sample page">
      <DashboardCard title="">
        <Typography></Typography>
        <Grid item xs={12} lg={12}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={4}>
              <Typography variant="h4" mb={1}>
                Meeting List
              </Typography>
            </Grid>
            <Grid item xs={12} lg={4}></Grid>
            <Grid item xs={12} lg={4}>
              <Button
                color="primary"
                variant="contained"
                size="large"
                fullWidth
                onClick={handleOpen}
              >
                Open modal
              </Button>
            </Grid>
          </Grid>
        </Grid>
        <br /> <br />
        <Grid item xs={12} lg={12}>
          <Grid container spacing={3}>
            {/* create file modal code */}
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Box sx={style}>
                    <InputLabel
                      style={{
                        fontSize: "16px",
                        lineHeight: "50px",
                        textTransform: "uppercase",
                        fontWeight: "600",
                        color: "#1c48c3",
                      }}
                    >
                      File
                    </InputLabel>
                    <Form onSubmit={handleSubmit}>
                      <CustomTextField
                        type="file"
                        onChange={handleFileSelect}
                      />

                      <FormGroup controlId="Status">
                        <InputLabel
                          style={{
                            fontSize: "16px",
                            lineHeight: "50px",
                            textTransform: "uppercase",
                            fontWeight: "600",
                            color: "#1c48c3",
                          }}
                        >
                          Meeting Record
                        </InputLabel>
                        <Select
                          name="{booking_id}"
                          onChange={(event) => {
                            setBookingId(event.target.value);
                          }}
                        >
                          {bookings.map((booking) => (
                            <MenuItem key={booking.id} value={booking.id}>
                              {booking.topic} | {booking.date} |{" "}
                              {booking.users.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormGroup>
                      <br />

                      <input type="submit" value="Upload File" />
                    </Form>
                    <DialogActions>
                      <Button onClick={handleClose}>Close</Button>
                    </DialogActions>
                  </Box>
                </Grid>
              </Grid>
            </Modal>
            {/* end create file modal code */}
            {/* update file modal code */}
            <Modal
              open={editOpen}
              onClose={() => setEditOpen(false)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Box sx={style}>
                    <InputLabel
                      style={{
                        fontSize: "16px",
                        lineHeight: "50px",
                        textTransform: "uppercase",
                        fontWeight: "600",
                        color: "#1c48c3",
                      }}
                    >
                      Edit File
                    </InputLabel>
                    <Form onSubmit={updateFile}>
                      <CustomTextField
                        type="file"
                        onChange={handleEditFieldChange}
                      />

                      <FormGroup controlId="Status">
                        <InputLabel
                          style={{
                            fontSize: "16px",
                            lineHeight: "50px",
                            textTransform: "uppercase",
                            fontWeight: "600",
                            color: "#1c48c3",
                          }}
                        >
                          Meeting Record
                        </InputLabel>
                        <Select
                          name="{booking_id}"
                          onChange={(event) => {
                            setBookingId(event.target.value);
                          }}
                        >
                          {bookings.map((booking) => (
                            <MenuItem key={booking.id} value={booking.id}>
                              {booking.topic} | {booking.date} |{" "}
                              {booking.users.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormGroup>
                      <br />

                      <Button variant="contained" color="primary">
                        Save Changes
                      </Button>
                    </Form>
                    <DialogActions>
                      <Button onClick={handleClose}>Close</Button>
                    </DialogActions>
                  </Box>
                </Grid>
              </Grid>
            </Modal>
            {/* upload file modal code */}
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead className="thead-color">
                  <TableRow>
                    <StyledTableCell className="thead-padding">
                      Id
                    </StyledTableCell>
                    <StyledTableCell className="thead-padding">
                      User Name
                    </StyledTableCell>
                    <StyledTableCell className="thead-padding">
                      Booking Name
                    </StyledTableCell>
                    <StyledTableCell className="thead-padding">
                      Passcode
                    </StyledTableCell>
                    <StyledTableCell className="thead-padding">
                      File
                    </StyledTableCell>
                    <StyledTableCell className="thead-padding">
                      Action
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {files.map((booking, index) => (
                    <StyledTableRow key={booking.id}>
                      <StyledTableCell>{++index}</StyledTableCell>
                      <StyledTableCell>
                        <Chip
                          avatar={
                            <Avatar
                              alt="Natacha"
                              src="/assets/images/profile/user-1.jpg"
                            />
                          }
                          label={booking.users.name}
                          variant="outlined"
                        />
                      </StyledTableCell>
                      <StyledTableCell>
                        {booking.bookings.topic}
                      </StyledTableCell>
                      <StyledTableCell>{booking.passcode}</StyledTableCell>
                      <StyledTableCell>
                        {booking.file ? (
                          // Check if the file is available before rendering the preview
                          <iframe
                            title="PowerPoint Presentation"
                            src={`https://docs.google.com/gview?url=${encodeURIComponent(
                              "http://3.108.66.9/storage/uploadedFiles/" +
                                booking.file
                            )}&embedded=true`}
                            width="100%"
                            height="100px"
                          />
                        ) : (
                          <p>File not available</p>
                        )}
                      </StyledTableCell>
                      <StyledTableCell>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() => handleEditButtonClick(booking.id)}
                        >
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
              count={files.length}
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

export default MeetingFileUpload;
