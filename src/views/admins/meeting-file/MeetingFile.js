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
//   const[files,setGetFile]=useState([])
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
  
  
//   const fetchBookings = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/bookings`);
//       setBookings(response.data);
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     }
//   };



//   const fetchGetFIle = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/get-file`);
//       setGetFile(response.data);
//       console.log('jdsds')
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     }
//   };
//   useEffect(() => {
//     fetchGetFIle();
//     fetchBookings();
//   }, []);

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     console.log("asasa", selectedFile);
//     const userData = {
//       // user_id:user_id,
//       selectedFile: selectedFile,
//       user_id: 1,
//       booking_id: booking_id,
//     };
//     console.log("Form", userData);
//     try {
//       const response = await axios.post(Constants.API_PATH+"/save-file", userData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       Swal.fire({
//         icon: "success",
//         text: response.data.message,
//       });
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
//                             <MenuItem key={booking.id} value={booking.id}>{booking.topic} | {booking.date}</MenuItem>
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
//             <TableContainer component={Paper}>
//               <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                 <TableHead className="thead-color">
//                   <TableRow>
//                     <StyledTableCell className="thead-padding">Id</StyledTableCell>
//                     <StyledTableCell className="thead-padding">User Name</StyledTableCell>
//                     <StyledTableCell className="thead-padding">Passcode</StyledTableCell>
//                     <StyledTableCell className="thead-padding">Booking Name</StyledTableCell>
//                     <StyledTableCell className="thead-padding">File</StyledTableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {files.map((booking, index) => (
//                     <StyledTableRow key={booking.id}>
//                       <StyledTableCell>{++index}</StyledTableCell>
//                       <StyledTableCell>{booking.passcode}</StyledTableCell>
//                       <StyledTableCell>
//                         <Chip
//                           avatar={<Avatar alt="Natacha" src="/assets/images/profile/user-1.jpg" />}
//                           label={booking.users.name}
//                           variant="outlined"
//                         />
//                       </StyledTableCell>
//                       <StyledTableCell>{booking.bookings.topic}</StyledTableCell>
//                       <StyledTableCell> 
//                       {booking.file ? ( // Check if the file is available before rendering the preview
//                       <iframe
//                         title="PowerPoint Presentation"
//                         src={`https://docs.google.com/gview?url=${encodeURIComponent(Constants.ROOT_URL+"/storage/uploadedFiles/"+booking.file)}&embedded=true`}
//                         width="100%"
//                         height="100px"
//                       />
//                     ) : (
//                       <p>File not available</p>
//                     )}


//                       </StyledTableCell>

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
 
  TableContainer,
  Paper,
 
  FormGroup,
  Button,
  Box,
} from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import DashboardCard from "../../../components/shared/DashboardCard";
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
import "bootstrap/dist/css/bootstrap.min.css";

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

const MeetingFileUploadAdmin = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [booking_id, setBookingId] = useState(null);
  const [mom_id, setMomId] = useState(null);
  const [user_id, setUserId] = useState(null);
  const [files, setFiles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [moms, setMoms] = useState([]);
  const [users, setUsers] = useState([]);
  // const [, setValidationError] = useState({});

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const fetchBookings = async () => {
    const res = await axios.get(`${Constants.API_PATH}/bookings`);
    setBookings(res.data);
  };

  const fetchMOMs = async () => {
    const res = await axios.get(`${Constants.API_PATH}/bookings-with-mom`);
    setMoms(res.data);
  };

  const fetchFiles = async () => {
    const res = await axios.get(`${Constants.API_PATH}/get-file`);
    setFiles(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(`${Constants.API_PATH}/staffs`);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchBookings();
    fetchMOMs();
    fetchFiles();
    fetchUsers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();

    for (let i = 0; i < selectedFile.length; i++) {
      formData.append("selectedFile[]", selectedFile[i]);
    }

    formData.append("user_id", user_id);
    formData.append("booking_id", booking_id);
    formData.append("mom_id", mom_id);

    try {
      await axios.post(`${Constants.API_PATH}/save-file`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Swal.fire({ icon: "success", text: "File uploaded successfully!" });
      fetchFiles();
      handleClose();
    } catch (error) {
      Swal.fire({
        text: error.response?.data?.message || "Upload failed.",
        icon: "error",
      });
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${Constants.API_PATH}/delete-file/${id}`);
      Swal.fire({ icon: "success", text: "File deleted successfully!" });
      fetchFiles();
    } catch (err) {
      Swal.fire({ icon: "error", text: "Failed to delete file." });
    }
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
  }));

  return (
    <PageContainer title="Admin Meeting Files" description="Upload/view meeting files">
      <DashboardCard title="">
        <Grid container spacing={3}>
          <Grid item xs={6}><Typography variant="h4">Meeting Files</Typography></Grid>
          <Grid item xs={6}><Button fullWidth variant="contained" onClick={handleOpen}>Upload New File</Button></Grid>
        </Grid>
<br/>
        <Modal open={open} onClose={handleClose}>
          <Grid container>
            <Grid item xs={12}>
              <Box sx={style}>
                <Form onSubmit={handleSubmit}>
                  <CustomTextField type="file" inputProps={{ multiple: true }} onChange={(e) => setSelectedFile(e.target.files)} />

                  <FormGroup>
                    <InputLabel>User</InputLabel>
                    <Select onChange={(e) => setUserId(e.target.value)}>
                      {users.map(user => <MenuItem value={user.id} key={user.id}>{user.name}</MenuItem>)}
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <InputLabel>Meeting</InputLabel>
                    <Select onChange={(e) => setBookingId(e.target.value)}>
                      {bookings.map(b => <MenuItem value={b.id} key={b.id}>{b.topic} | {b.date}</MenuItem>)}
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <InputLabel>MOM</InputLabel>
                    <Select onChange={(e) => setMomId(e.target.value)}>
                      {moms.map(m => <MenuItem value={m.id} key={m.id}>{m.topic} | {m.date}</MenuItem>)}
                    </Select>
                  </FormGroup>

                  <input type="submit" value="Upload" />
                </Form>
                <DialogActions><Button onClick={handleClose}>Close</Button></DialogActions>
              </Box>
            </Grid>
          </Grid>
        </Modal>

        <TableContainer component={Paper}>
          <Table className="table table-bordered table-hover">
            <TableHead className="tablebac thead-color">
              <TableRow >
                <StyledTableCell>ID</StyledTableCell>
                <StyledTableCell>User</StyledTableCell>
                <StyledTableCell>Booking</StyledTableCell>
                <StyledTableCell>Passcode</StyledTableCell>
                <StyledTableCell>File</StyledTableCell>
                <StyledTableCell>Actions</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {files.map((file, index) => (
                <StyledTableRow key={file.id}>
                  <StyledTableCell>{index + 1}</StyledTableCell>
                  <StyledTableCell>{file.users?.name}</StyledTableCell>
                  <StyledTableCell>{file.bookings?.topic}</StyledTableCell>
                  <StyledTableCell>{file.passcode}</StyledTableCell>
                  <StyledTableCell>
                    {file.file ? (
                      <iframe
                        title="file-preview"
                        src={`https://docs.google.com/gview?url=${encodeURIComponent(Constants.ROOT_URL + "/storage/uploadedFiles/" + file.file)}&embedded=true`}
                        width="100%"
                        height="100px"
                      />
                    ) : "No File"}
                  </StyledTableCell>
                  <StyledTableCell>
                    <Button color="error" onClick={() => handleDelete(file.id)}>Delete</Button>
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={files.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => setRowsPerPage(+e.target.value)}
        />
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingFileUploadAdmin;