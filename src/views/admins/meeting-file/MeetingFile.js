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
  Grid,
  TablePagination,
  TableCell,
  DialogActions,
  Select,
  MenuItem,
  Modal,
  IconButton,
  CircularProgress,
  Fade,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import Swal from "sweetalert2";
import axios from "axios";
import Form from "react-bootstrap/Form";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import * as Constants from "../../../constants/Constants";
import "bootstrap/dist/css/bootstrap.min.css";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "rgba(255,255,255,0.95)",
  boxShadow: 24,
  borderRadius: "16px",
  p: 4,
  backdropFilter: "blur(12px)",
};

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${TableCell.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    fontWeight: 600,
  },
  [`&.${TableCell.body}`]: { fontSize: 14 },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": { backgroundColor: theme.palette.action.hover },
}));

const MeetingFileUploadAdmin = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [bookingId, setBookingId] = useState("");
  const [momId, setMomId] = useState("");
  const [userId, setUserId] = useState("");

  const [files, setFiles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [moms, setMoms] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchBookings();
    fetchMoms();
    fetchFiles();
    fetchUsers();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${Constants.API_PATH}/bookings`);
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const fetchMoms = async () => {
    try {
      const res = await axios.get(`${Constants.API_PATH}/bookings-with-mom`);
      setMoms(res.data);
    } catch (err) {
      console.error("Error fetching MOMs:", err);
    }
  };

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${Constants.API_PATH}/get-file`);
      setFiles(res.data);
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${Constants.API_PATH}/staffs`);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  if (!selectedFile || !bookingId || !userId) {
    Swal.fire({
      icon: "warning",
      text: "Please select file, meeting, and user before uploading.",
    });
    return;
  }

  const formData = new FormData();
  for (let i = 0; i < selectedFile.length; i++) {
    formData.append("selectedFile[]", selectedFile[i]);
  }

  formData.append("user_id", userId);
  formData.append("booking_id", bookingId);
  formData.append("mom_id", momId);

  setLoading(true);

  try {
    // ✅ Step 1: Upload file
    await axios.post(`${Constants.API_PATH}/save-file`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // ✅ Close modal immediately after upload success
    setOpen(false);
    setLoading(false);

    Swal.fire({
      icon: "success",
      title: "Uploaded!",
      text: "File uploaded successfully. Mail is being sent in background.",
      timer: 2000,
      showConfirmButton: false,
    });

    // ✅ Step 2: Trigger mail in background (non-blocking)
    setTimeout(async () => {
      try {
        await axios.post(`${Constants.API_PATH}/notify-file-upload`, {
          booking_id: bookingId,
        });
        console.log("📧 Mail sent successfully in background");
      } catch (mailErr) {
        console.warn("⚠️ Background mail send failed:", mailErr);
      }
    }, 500);

    // ✅ Refresh data quietly
    fetchFiles();
    setSelectedFile(null);
    setBookingId("");
    setMomId("");
    setUserId("");
  } catch (error) {
    setLoading(false);
    Swal.fire({
      icon: "error",
      text: error.response?.data?.message || "Upload failed.",
    });
  }
};


  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This file will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${Constants.API_PATH}/delete-file/${id}`);
          Swal.fire("Deleted!", "The file has been removed.", "success");
          fetchFiles();
        } catch (error) {
          Swal.fire("Error!", "Failed to delete the file.", "error");
        }
      }
    });
  };

  const handleChangePage = (e, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  return (
    <PageContainer title="Admin Meeting Files" description="Upload and manage meeting files">
      <DashboardCard>
        <Grid container justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" fontWeight={600}>Meeting Files</Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#0c54a0",
              borderRadius: "8px",
              textTransform: "none",
            }}
            onClick={() => setOpen(true)}
          >
            + Upload New File
          </Button>
        </Grid>

        {/* ===== Modal ===== */}
        <Modal open={open} onClose={() => setOpen(false)} closeAfterTransition>
          <Fade in={open}>
            <Box sx={modalStyle}>
              {/* Header */}
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={600}>
                  Upload Meeting File
                </Typography>
                <IconButton onClick={() => setOpen(false)}>
                  <CloseIcon />
                </IconButton>
              </Box>

              <Form onSubmit={handleSubmit}>
                <FormGroup sx={{ mb: 2 }}>
                  <InputLabel>File(s)</InputLabel>
                  <CustomTextField
                    type="file"
                    inputProps={{ multiple: true }}
                    onChange={(e) => setSelectedFile(e.target.files)}
                  />
                </FormGroup>

                <FormGroup sx={{ mb: 2 }}>
                  <InputLabel>User</InputLabel>
                  <Select
                    fullWidth
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  >
                    {users.map((u) => (
                      <MenuItem key={u.id} value={u.id}>
                        {u.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormGroup>

                <FormGroup sx={{ mb: 2 }}>
                  <InputLabel>Meeting</InputLabel>
                  <Select
                    fullWidth
                    value={bookingId}
                    onChange={(e) => setBookingId(e.target.value)}
                  >
                    {bookings.map((b) => (
                      <MenuItem key={b.id} value={b.id}>
                        {b.topic} | {b.date}
                      </MenuItem>
                    ))}
                  </Select>
                </FormGroup>

                <FormGroup sx={{ mb: 2 }}>
                  <InputLabel>MOM</InputLabel>
                  <Select
                    fullWidth
                    value={momId}
                    onChange={(e) => setMomId(e.target.value)}
                  >
                    {moms.map((m) => (
                      <MenuItem key={m.id} value={m.id}>
                        {m.topic} | {m.date}
                      </MenuItem>
                    ))}
                  </Select>
                </FormGroup>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{
                    mt: 2,
                    py: 1,
                    backgroundColor: "#0c54a0",
                    borderRadius: "8px",
                  }}
                >
                  {loading ? <CircularProgress size={22} color="inherit" /> : "Upload"}
                </Button>
              </Form>

              <DialogActions sx={{ mt: 2 }}>
                <Button onClick={() => setOpen(false)}>Cancel</Button>
              </DialogActions>
            </Box>
          </Fade>
        </Modal>

        {/* ===== Table ===== */}
        <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 2, boxShadow: 2 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#0c54a0" }}>
              <TableRow>
                <StyledTableCell>ID</StyledTableCell>
                <StyledTableCell>User</StyledTableCell>
                <StyledTableCell>Meeting</StyledTableCell>
                <StyledTableCell>Passcode</StyledTableCell>
                <StyledTableCell>File</StyledTableCell>
                <StyledTableCell>Actions</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {files
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((f, i) => (
                  <StyledTableRow key={f.id}>
                    <StyledTableCell>{i + 1}</StyledTableCell>
                    <StyledTableCell>{f.users?.name}</StyledTableCell>
                    <StyledTableCell>{f.bookings?.topic}</StyledTableCell>
                    <StyledTableCell>{f.passcode}</StyledTableCell>
                    <StyledTableCell>
                      {f.file ? (
                        <Button
                          href={`${Constants.ROOT_URL}/storage/uploadedFiles/${f.file}`}
                          target="_blank"
                          variant="outlined"
                          size="small"
                        >
                          View
                        </Button>
                      ) : (
                        "No File"
                      )}
                    </StyledTableCell>
                    <StyledTableCell>
                      <button className="btn btn-danger" color="error" onClick={() => handleDelete(f.id)}>
                        Delete
                      </button>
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
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </DashboardCard>
    </PageContainer>
  );
};

export default MeetingFileUploadAdmin;
