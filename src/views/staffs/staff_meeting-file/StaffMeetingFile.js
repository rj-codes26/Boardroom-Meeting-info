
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
//   Button,
//   Box,
//   Grid,
//   MenuItem,
//   Select,
//   Modal,
 
// } from "@mui/material";
// import TablePagination from "@mui/material/TablePagination";
// import TableCell, { tableCellClasses } from "@mui/material/TableCell";
// import { styled } from "@mui/material/styles";
// import PageContainer from "../../../components/container/PageContainer";
// import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
// import DashboardCard from "../../../components/shared/DashboardCard";
// import * as Constants from "../../../constants/Constants";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Form from "react-bootstrap/Form";
// import { useAuthState } from "../../../Context/context";
// import "bootstrap/dist/css/bootstrap.min.css";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "90%",
//   maxWidth: 400,
//   bgcolor: "background.paper",
//   border: "2px solid #000",
//   boxShadow: 24,
//   p: 4,
// };

// const StyledTableCell = styled(TableCell)(({ theme }) => ({
//   [`&.${tableCellClasses.head}`]: {
//     backgroundColor: theme.palette.common.black,
//     color: theme.palette.common.white,
//   },
//   [`&.${tableCellClasses.body}`]: {
//     fontSize: 14,
//   },
// }));

// const StyledTableRow = styled(TableRow)(({ theme }) => ({
//   "&:nth-of-type(odd)": {
//     backgroundColor: theme.palette.action.hover,
//   },
//   "&:last-child td, &:last-child th": {
//     border: 0,
//   },
// }));

// const MeetingFileUpload = () => {
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [bookings, setBookings] = useState([]);
//   const [moms, setMoms] = useState([]);
//   const [files, setFiles] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [bookingId, setBookingId] = useState(null);
//   const [momId, setMomId] = useState(null);
//   const [editFileState, setEditFileState] = useState({});
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const { user } = useAuthState();
//   const userId = user.id;

//   // const theme = useTheme();
//   // const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   useEffect(() => {
//     fetchBookings();
//     fetchMoms();
//     fetchFiles();
//   }, []);

//   const fetchBookings = async () => {
//     const res = await axios.get(`${Constants.API_PATH}/bookings_by_user_id/${userId}`);
//     setBookings(res.data);
//   };

//   const fetchMoms = async () => {
//     const res = await axios.get(`${Constants.API_PATH}/mom_by_user_id/${userId}`);
//     setMoms(res.data);
//   };

//   const fetchFiles = async () => {
//     const res = await axios.get(`${Constants.API_PATH}/get_file_by_user_id/${userId}`);
//     setFiles(res.data);
//   };

//   const isUploadAllowed = (meetingDate) => {
//     if (!meetingDate) return true;
//     const now = new Date();
//     const meeting = new Date(meetingDate);
//     const diffInHours = (meeting - now) / 3600000;
//     return diffInHours > 48 && now < meeting;
//   };

//   const needsUploadReminder = (meetingDate, hasFile) => {
//     if (!meetingDate || hasFile) return false;
//     const now = new Date();
//     const meeting = new Date(meetingDate);
//     const diffInDays = (meeting - now) / (1000 * 60 * 60 * 24);
//     return diffInDays <= 7 && diffInDays > 2;
//   };

//   const isUploadOverdue = (meetingDate, hasFile) => {
//     if (!meetingDate || hasFile) return false;
//     return new Date() > new Date(meetingDate);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     for (let file of selectedFile) formData.append("selectedFile[]", file);
//     formData.append("user_id", userId);
//     formData.append("booking_id", bookingId);
//     formData.append("mom_id", momId);

//     try {
//       await axios.post(`${Constants.API_PATH}/staff-save-file`, formData);
//       toast.success("✅ File uploaded successfully!");
//       fetchFiles();
//       setOpen(false);
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Upload failed.");
//     }
//   };

//   const updateFile = async (e) => {
//     e.preventDefault();
//     const payload = {
//       selectedFile: editFileState?.selectedFile,
//       user_id: userId,
//       booking_id: editFileState?.bookingId,
//       fileId: editFileState?.fileId,
//     };
//     try {
//       const res = await axios.post(`${Constants.API_PATH}/update-file/${editFileState?.bookingId}`, payload);
//       if (res.status === 200) {
//         toast.success(res.data.message);
//          await notifyAttendeesAfterUpload(bookingId, userId);
//         setEditOpen(false);
//         fetchFiles();
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Update failed.");
//     }
//   };

//   const notifyAttendeesAfterUpload = async (bookingId, userId) => {
//   try {
//     await axios.post(`${Constants.API_PATH}/notify-file-upload`, {
//       user_id: userId,
//       booking_id: bookingId,
//     });
//     toast.info("📧 Email notification sent to attendees.");
//   } catch (error) {
//     toast.error("❌ Failed to notify attendees.");
//     console.error("Notification error:", error);
//   }
// };


//   return (
//     <PageContainer title="Meeting File Upload" description="Upload files before meetings">
//       <DashboardCard>
//         <ToastContainer position="top-right" autoClose={3000} />
//         <Grid container justifyContent="space-between" alignItems="center">
//           <Typography variant="h4">Meeting List</Typography>
//           <Button variant="contained" onClick={() => setOpen(true)}>Upload File</Button>
//         </Grid>

//         {/* Upload Modal */}
//         <Modal open={open} onClose={() => setOpen(false)}>
//           <Box sx={style}>
//             <Typography variant="h6">Upload Meeting File</Typography>
//             <Form onSubmit={handleSubmit}>
//               <CustomTextField type="file" inputProps={{ multiple: true }} onChange={(e) => setSelectedFile(e.target.files)} />
//               <InputLabel>Meeting</InputLabel>
//               <Select fullWidth value={bookingId || ""} onChange={(e) => setBookingId(e.target.value)}>
//                 {bookings.map(b => <MenuItem key={b.id} value={b.id}>{b.topic} | {b.date}</MenuItem>)}
//               </Select>
//               <InputLabel>MOM</InputLabel>
//               <Select fullWidth value={momId || ""} onChange={(e) => setMomId(e.target.value)}>
//                 {moms.map(m => <MenuItem key={m.id} value={m.id}>{m.topic} | {m.date}</MenuItem>)}
//               </Select>
//               {!isUploadAllowed(bookings.find(b => b.id === bookingId)?.date) && (
//                 <Typography color="error">⛔ Upload blocked 48 hours before or after meeting.</Typography>
//               )}
//               <Button type="submit" disabled={!isUploadAllowed(bookings.find(b => b.id === bookingId)?.date)}>Submit</Button>
//             </Form>
//           </Box>
//         </Modal>

//         {/* File Table */}
//         <TableContainer component={Paper} sx={{ mt: 3 }}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <StyledTableCell>ID</StyledTableCell>
//                 <StyledTableCell>User</StyledTableCell>
//                 <StyledTableCell>Meeting</StyledTableCell>
//                 <StyledTableCell>Passcode</StyledTableCell>
//                 <StyledTableCell>File</StyledTableCell>
//                 <StyledTableCell>Action</StyledTableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {files.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((f, i) => (
//                 <StyledTableRow key={f.id}>
//                   <StyledTableCell>{i + 1}</StyledTableCell>
//                   <StyledTableCell>
//                     <Chip avatar={<Avatar src="/assets/images/profile/user-1.jpg" />} label={f.users.name} />
//                   </StyledTableCell>
//                   <StyledTableCell>{f.bookings.topic}</StyledTableCell>
//                   <StyledTableCell>{f.passcode}</StyledTableCell>
//                   <StyledTableCell>
//                     {f.file ? (
//                       <iframe
//                         src={`https://docs.google.com/gview?url=${encodeURIComponent(Constants.ROOT_URL + "/storage/uploadedFiles/" + f.file)}&embedded=true`}
//                         width="100%"
//                         height="100"
//                         title="Preview"
//                       />
//                     ) : (
//                       <Typography color={
//                         isUploadOverdue(f.bookings.date, false)
//                           ? "error"
//                           : needsUploadReminder(f.bookings.date, false)
//                           ? "warning.main"
//                           : "textSecondary"
//                       }>
//                         {isUploadOverdue(f.bookings.date, false) ? "❌ Overdue - No File"
//                           : needsUploadReminder(f.bookings.date, false) ? "⚠️ Upload soon"
//                           : "File not available"}
//                       </Typography>
//                     )}
//                   </StyledTableCell>
//                   <StyledTableCell>
//                     <Button variant="outlined" onClick={() => {
//                       setEditFileState({
//                         bookingId: f.booking_id,
//                         fileId: f.id,
//                         selectedFile: null,
//                       });
//                       setEditOpen(true);
//                     }}>
//                       Edit
//                     </Button>
//                   </StyledTableCell>
//                 </StyledTableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         <TablePagination
//           component="div"
//           count={files.length}
//           page={page}
//           onPageChange={(e, newPage) => setPage(newPage)}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={(e) => setRowsPerPage(+e.target.value)}
//         />

//         {/* Edit Modal */}
//         <Modal open={editOpen} onClose={() => setEditOpen(false)}>
//           <Box sx={style}>
//             <Typography variant="h6">Edit File</Typography>
//             <Form onSubmit={updateFile}>
//               <CustomTextField type="file" onChange={(e) => setEditFileState(prev => ({ ...prev, selectedFile: e.target.files[0] }))} />
//               <Button type="submit" variant="contained">Save</Button>
//             </Form>
//           </Box>
//         </Modal>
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
  Button,
  Box,
  Grid,
  MenuItem,
  Select,
  Modal,IconButton,
} from "@mui/material";
import {FormGroup} from '@mui/material';
import TablePagination from "@mui/material/TablePagination";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import { styled } from "@mui/material/styles";
import PageContainer from "../../../components/container/PageContainer";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import DashboardCard from "../../../components/shared/DashboardCard";
import * as Constants from "../../../constants/Constants";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Form from "react-bootstrap/Form";
import { useAuthState } from "../../../Context/context";
import "bootstrap/dist/css/bootstrap.min.css";
import CloseIcon from '@mui/icons-material/Close';

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  maxWidth: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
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
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const ModalHeader = ({ title, onClose }) => (
  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
    <Typography variant="h6">{title}</Typography>
    <IconButton onClick={onClose}><CloseIcon /></IconButton>
  </Box>
);

const MeetingFileUpload = () => {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [moms, setMoms] = useState([]);
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [bookingId, setBookingId] = useState(null);
  const [momId, setMomId] = useState(null);
  const [editFileState, setEditFileState] = useState({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { user } = useAuthState();
  const userId = user.id;

  useEffect(() => {
    fetchBookings();
    fetchMoms();
    fetchFiles();
  }, []);

  const fetchBookings = async () => {
    const res = await axios.get(`${Constants.API_PATH}/bookings_by_user_id/${userId}`);
    setBookings(res.data);
  };

  const fetchMoms = async () => {
    const res = await axios.get(`${Constants.API_PATH}/mom_by_user_id/${userId}`);
    setMoms(res.data);
  };

  const fetchFiles = async () => {
    const res = await axios.get(`${Constants.API_PATH}/get_file_by_user_id/${userId}`);
    setFiles(res.data);
  };

  const isUploadAllowed = (meetingDate) => {
    if (!meetingDate) return true;
    const now = new Date();
    const meeting = new Date(meetingDate);
    const diffInHours = (meeting - now) / (1000 * 60 * 60);
    return diffInHours >= 48;
  };

  const needsUploadReminder = (meetingDate, hasFile) => {
    if (!meetingDate || hasFile) return false;
    const now = new Date();
    const meeting = new Date(meetingDate);
    const diffInDays = (meeting - now) / (1000 * 60 * 60 * 24);
    return diffInDays <= 7 && diffInDays > 2;
  };

  const isUploadOverdue = (meetingDate, hasFile) => {
    if (!meetingDate || hasFile) return false;
    return new Date() > new Date(meetingDate);
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  for (let file of selectedFile) formData.append("selectedFile[]", file);
  formData.append("user_id", userId);
  formData.append("booking_id", bookingId);
  formData.append("mom_id", momId);

  try {
    await axios.post(`${Constants.API_PATH}/staff-save-file`, formData);
    toast.success("✅ File uploaded successfully!");
    fetchFiles();

    // Notify attendees in a separate try-catch to prevent modal-blocking
    try {
      await notifyAttendeesAfterUpload(bookingId, userId);
    } catch (notifyErr) {
      console.error("Notification failed but continuing:", notifyErr);
      toast.error("⚠️ Notification failed, but file uploaded.");
    }

    setOpen(false); // Now safely close the modal
  } catch (error) {
    toast.error(error.response?.data?.message || "Upload failed.");
  }
};

  const updateFile = async (e) => {
    e.preventDefault();
    const payload = {
      selectedFile: editFileState?.selectedFile,
      user_id: userId,
      booking_id: editFileState?.bookingId,
      fileId: editFileState?.fileId,
    };
    try {
      const res = await axios.post(`${Constants.API_PATH}/update-file/${editFileState?.bookingId}`, payload);
      if (res.status === 200) {
        toast.success(res.data.message);
       
        setEditOpen(false);
        fetchFiles();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed.");
    }
  };

  const notifyAttendeesAfterUpload = async (bookingId, userId) => {
    try {
      await axios.post(`${Constants.API_PATH}/notify-file-upload`, {
        user_id: userId,
        booking_id: bookingId,
      });
      toast.info("📧 Email notification sent to attendees.");
    } catch (error) {
      toast.error("❌ Failed to notify attendees.");
      console.error("Notification error:", error);
    }
  };

  return (
    <PageContainer title="Meeting File Upload" description="Upload files before meetings">
      <DashboardCard>
        <ToastContainer position="top-right" autoClose={3000} />
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography variant="h4">Meeting List</Typography>
          <Button variant="contained" onClick={() => setOpen(true)}>Upload File</Button>
        </Grid>

        {/* Upload Modal */}
        <Modal open={open} onClose={() => setOpen(false)}>
          <Box sx={style}>
          <ModalHeader title="Upload Meeting File" onClose={() => setOpen(false)} />
            {/* <Typography variant="h6">Upload Meeting File</Typography> */}
            <Form onSubmit={handleSubmit}>
              <FormGroup controlId="file">
            <CustomTextField type="file" inputProps={{ multiple: true }} onChange={(e) => setSelectedFile(e.target.files)} />
              </FormGroup>
              <FormGroup controlId="meeting">
              <InputLabel>Meeting</InputLabel>
              <Select fullWidth value={bookingId || ""} onChange={(e) => setBookingId(e.target.value)}>
                {bookings.map(b => {
                  const alreadyUploaded = files.find(f => f.booking_id === b.id);
                  return (
                    <MenuItem key={b.id} value={b.id}>
                      {b.topic} | {b.date} {alreadyUploaded ? "(Uploaded)" : ""}
                    </MenuItem>
                  );
                })}
              </Select>
                  </FormGroup>
                  <FormGroup controlId="meeting">
              <InputLabel>MOM</InputLabel>
              <Select fullWidth value={momId || ""} onChange={(e) => setMomId(e.target.value)}>
                {moms.map(m => <MenuItem key={m.id} value={m.id}>{m.topic} | {m.date}</MenuItem>)}
              </Select>
              </FormGroup>
              {!isUploadAllowed(bookings.find(b => b.id === bookingId)?.date) && (
                <Typography color="error">⛔ Upload blocked 48 hours before meeting.</Typography>
              )}
              <Button
                type="submit"
                variant="contained"
                style={{marginTop:"20px",width:"100%"}}
                className="btn btn-primary"
                disabled={!isUploadAllowed(bookings.find(b => b.id === bookingId)?.date)}
              >
                Submit
              </Button>
            </Form>
          </Box>
        </Modal>

        {/* File Table */}
        <TableContainer component={Paper} sx={{ mt: 3 }}>
          <Table>
            <TableHead >
              <TableRow>
                
                <StyledTableCell>ID</StyledTableCell>
                <StyledTableCell>User</StyledTableCell>
                <StyledTableCell>Meeting</StyledTableCell>
                <StyledTableCell>Passcode</StyledTableCell>
                <StyledTableCell>File</StyledTableCell>
                <StyledTableCell>Action</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {files.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((f, i) => (
                <StyledTableRow key={f.id}>
                  <StyledTableCell>{i + 1}</StyledTableCell>
                  <StyledTableCell>
                    <Chip avatar={<Avatar src="/assets/images/profile/user-1.jpg" />} label={f.users.name} />
                  </StyledTableCell>
                  <StyledTableCell>{f.bookings.topic}</StyledTableCell>
                  <StyledTableCell>{f.passcode}</StyledTableCell>
                  <StyledTableCell>
                    {f.file ? (
                      <iframe
                        src={`https://docs.google.com/gview?url=${encodeURIComponent(Constants.ROOT_URL + "/storage/uploadedFiles/" + f.file)}&embedded=true`}
                        width="100%"
                        height="100"
                        title="Preview"
                      />
                    ) : (
                      <Typography color={
                        isUploadOverdue(f.bookings.date, false)
                          ? "error"
                          : needsUploadReminder(f.bookings.date, false)
                          ? "warning.main"
                          : "textSecondary"
                      }>
                        {isUploadOverdue(f.bookings.date, false) ? "❌ Overdue - No File"
                          : needsUploadReminder(f.bookings.date, false) ? "⚠️ Upload soon"
                          : "File not available"}
                      </Typography>
                    )}
                  </StyledTableCell>
                  <StyledTableCell>
                    <Button variant="outlined" onClick={() => {
                      setEditFileState({
                        bookingId: f.booking_id,
                        fileId: f.id,
                        selectedFile: null,
                      });
                      setEditOpen(true);
                    }}>
                      Edit
                    </Button>
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={files.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => setRowsPerPage(+e.target.value)}
        />

        {/* Edit Modal */}
        <Modal open={editOpen} onClose={() => setEditOpen(false)}>
          <Box sx={style}>
            <Typography variant="h6">Edit File</Typography>
            <Form onSubmit={updateFile}>
              <CustomTextField type="file" onChange={(e) => setEditFileState(prev => ({ ...prev, selectedFile: e.target.files[0] }))} />
             <br/>
              <Button type="submit" variant="contained">Save</Button>
            </Form>
          </Box>
        </Modal>
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingFileUpload;

