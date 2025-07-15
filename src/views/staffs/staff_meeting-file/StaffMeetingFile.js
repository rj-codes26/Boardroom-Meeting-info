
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

const MeetingFileUpload = () => {
  const [editOpen, setEditOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [booking_id, setBookingId] = useState(null);
   const [mom_id, setMomId] = useState(null);
  const [editFileState,setEditFileState] = useState({});
  const [, setValidationError] = useState({});
  const userWithToken = ApiService.checkLogin();
  console.log("User fetched -", userWithToken);
  const [bookings, setBookings] = useState([]);
  const [moms, setMoms] = useState([]);
  //const [edits, setEditGetFile] = useState([]);
  const [files, setGetFile] = useState([]);

  // Get Current user Id
  const userState = useAuthState();
  const user = userState.user;

  useEffect(() => {
    fetchGetFile();
    fetchBookings();
    fetchMOMs();
    //fetchEditGetFile();
  }, []);

  // Edit Modal Option Button Click Action
  const handleEditButtonClick = (bookingFileData) => {
    //fetchEditGetFile(bookingId);
    setEditFileState({...editFileState,bookingId:bookingFileData.booking_id, fileId:bookingFileData.id});
    setEditOpen(true);
  };

  const handleEditFieldChange = (event) => {
    // Update the editItem state with the new field value
    //let newFile = event.target.files[0];
    setEditFileState({...editFileState, selectedFile: event.target.files[0]});
  };

  const updateFile = async (event) => {
    event.preventDefault();
    

    const editItem2 = {
      // user_id:user_id,
      selectedFile: editFileState?.selectedFile,
      user_id: user.id, // Changed 'user_id' to 'user.id'
      booking_id: editFileState?.bookingId,
      fileId:editFileState?.fileId
    };

    console.log("Edit-Item-2", editItem2);
    try {
      const response = await axios.post(
        `${Constants.API_PATH}/update-file/${editFileState?.bookingId}`,
        editItem2
      );

      if(response.status == 200){
      // Show success message
      Swal.fire({
        icon: "success",
        text: response.data.message,
      });
      handleEditClose();
    }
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
  const fetchMOMs = async () => {
    try {
      const response = await axios.get(
        `${Constants.API_PATH}/mom_by_user_id/${user_id}`
      );
      setMoms(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const fetchGetFile = async () => {
    try {
      const response = await axios.get(
        `${Constants.API_PATH}/get_file_by_user_id/${user_id}`
      );
      console.log("fetch get file response- ",response );
      setGetFile(response.data);
      if (response.status === 200) {
        // const pptFilePath = response.data.file;
        // const pptFileUrl = `http://35.154.18.182/storage/uploadedFiles/${pptFilePath}`;
        // setPptUrl(pptFileUrl);
      } else {
        console.error("Error fetching the PowerPoint file.");
      }
    } catch (error) {
      console.error("Error fetching the PowerPoint file:", error);
    }
  };

  // const fetchEditGetFile = async (bookingId) => {
  //   try {
  //     const response = await axios.get(
  //       `${Constants.API_PATH}/update-file/${bookingId}`
  //     );
  //    // setEditGetFile(response.data);
  //     if (response.status === 200) {
  //       // const pptFilePath = response.data.file;
  //       // const pptFileUrl = `http://35.154.18.182/storage/uploadedFiles/${pptFilePath}`;
  //       // setPptUrl(pptFileUrl);
  //     } else {
  //       console.error("Error fetching the PowerPoint file.");
  //     }
  //   } catch (error) {
  //     console.error("Error fetching the PowerPoint file:", error);
  //   }
  // };
const handleSubmit = async (event) => {
  event.preventDefault();
  const formData = new FormData();

  for (let i = 0; i < selectedFile.length; i++) {
    formData.append("selectedFile[]", selectedFile[i]); // ✅ corrected name
  }

  formData.append("user_id", user_id);
  formData.append("booking_id", booking_id);
  formData.append("mom_id", mom_id); // if you are storing mom_id too

  try {
    await axios.post(
      `${Constants.API_PATH}/save-file`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    Swal.fire({ icon: "success", text: "File uploaded successfully!" });
    fetchGetFile();
    handleClose();
  } catch (error) {
    if (error.response && error.response.status === 422) {
      setValidationError(error.response.data.errors);
    } else {
      Swal.fire({
        text: error.response?.data?.message || "Upload failed.",
        icon: "error",
      });
    }
  }
};


  const handleFileSelect = (event) => {
    // console.log("hh",event.target.files[0])
    setSelectedFile(event.target.files); 
    // setSelectedFile(event.target.files[0]);
  };

  const handleClose = () => {
    setOpen(false);
    setEditOpen(false);
  };

  const handleEditClose = () => {
    console.log("Edit modal closed");
    setEditFileState({});
    setEditOpen(false);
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
                        inputProps={{ multiple: true }}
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
                          MOM Record
                        </InputLabel>
                         <Select
                          name="{mom_id}"
                          onChange={(event) => {
                           setMomId(event.target.value);
                          }}
                        >
                          {moms.map((mom) => (
                            <MenuItem key={mom.id} value={mom.id}>
                              {mom.topic} | {mom.date} |{" "}
                              {mom.users.name}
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
              onClose={() => handleEditClose()}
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

                      {/* <FormGroup controlId="Status">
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
                      </FormGroup> */}
                      <br />

                      <Button variant="contained" type = "submit" color="primary">
                        Save Changes
                      </Button>
                    </Form>
                    <DialogActions>
                      <Button onClick={handleEditClose}>Close</Button>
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
                  {files.map((bookingFileData, index) => (
                    <StyledTableRow key={bookingFileData.id}>
                      <StyledTableCell>{++index}</StyledTableCell>
                      <StyledTableCell>
                        <Chip
                          avatar={
                            <Avatar
                              alt="Natacha"
                              src="/assets/images/profile/user-1.jpg"
                            />
                          }
                          label={bookingFileData.users.name}
                          variant="outlined"
                        />
                      </StyledTableCell>
                      <StyledTableCell>
                        {bookingFileData.bookings.topic}
                      </StyledTableCell>
                      <StyledTableCell>{bookingFileData.passcode}</StyledTableCell>
                      <StyledTableCell>
                        {bookingFileData.file ? (
                          // Check if the file is available before rendering the preview
                          <iframe
                            title="PowerPoint Presentation"
                            src={`https://docs.google.com/gview?url=${encodeURIComponent(
                              Constants.ROOT_URL+"/storage/uploadedFiles/" +
                              bookingFileData.file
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
                          onClick={() => handleEditButtonClick(bookingFileData)}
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
