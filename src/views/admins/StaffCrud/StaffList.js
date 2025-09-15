import React, { useEffect, useMemo, useState } from "react";
import {
  Typography, Button, Table, TableBody, TableHead, TableRow,
  TableContainer, Paper, Stack, Box, Grid, TextField, MenuItem
} from "@mui/material";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TablePagination from "@mui/material/TablePagination";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import Form from "react-bootstrap/Form";


const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
    fontWeight: 600,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": { backgroundColor: theme.palette.action.hover },
  "&:last-child td, &:last-child th": { border: 0 },
}));

const StaffList = () => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10; // fixed to 10 as requested
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [, setFile] = useState("");
  const [staffs, setStaffs] = useState([]);

  // per-column filters
  const [filters, setFilters] = useState({
    id: "",
    name: "",
    email: "",
    phone_no: "",
    status: "", // "", "1", "0"
    text_password: "",
  });

  useEffect(() => {
    fetchStaffs();
  }, []);

  const fetchStaffs = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/staffs`);
      setStaffs(response.data || []);
      setPage(0); // reset to first page after fetch
    } catch (error) {
      console.error("Error fetching staffs:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the staff record.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`${Constants.API_PATH}/staffs/${id}`);
        Swal.fire("Deleted!", "Staff has been deleted.", "success");
        fetchStaffs();
      } catch (error) {
        Swal.fire("Error", "Failed to delete staff.", "error");
      }
    }
  };

  const openEditModal = (staff) => {
    setEditData(staff);
    setEditModalOpen(true);
  };

  const handleUpdateSubmit = async () => {
    try {
      await axios.put(`${Constants.API_PATH}/staffs/${editData.id}`, editData);
      Swal.fire("Success", "Staff updated successfully", "success");
      setEditModalOpen(false);
      fetchStaffs();
    } catch (error) {
      Swal.fire("Error", error.response?.data?.message || "Update failed", "error");
    }
  };

  const sendMail = async (id) => {
    try {
      const { data } = await axios.get(`${Constants.API_PATH}/send-mail/${id}`);
      Swal.fire({ icon: "success", text: data.message });
    } catch (e) {
      Swal.fire({ text: e.response?.data?.message || "Failed to send mail", icon: "error" });
    }
  };

  // helpers
  const includes = (value, needle) =>
    String(value ?? "")
      .toLowerCase()
      .includes(String(needle ?? "").toLowerCase());

  const filteredStaffs = useMemo(() => {
    return (staffs || []).filter((s, idx) => {
      // "Id" column shown is index+1; still allow filtering by actual shown index
      const shownId = idx + 1;
      if (filters.id && !includes(shownId, filters.id)) return false;
      if (filters.name && !includes(s.name, filters.name)) return false;
      if (filters.email && !includes(s.email, filters.email)) return false;
      if (filters.phone_no && !includes(s.phone_no, filters.phone_no)) return false;
      if (filters.text_password && !includes(s.text_password, filters.text_password)) return false;
      if (filters.status !== "" && String(s.status) !== String(filters.status)) return false;
      return true;
    });
  }, [staffs, filters]);

  const paginatedStaffs = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredStaffs.slice(start, start + rowsPerPage);
  }, [filteredStaffs, page]);

  const handleChangePage = (_e, newPage) => setPage(newPage);

  const onFilterChange = (field) => (e) => {
    setFilters((f) => ({ ...f, [field]: e.target.value }));
    setPage(0); // reset page when filters change
  };

  return (
    <PageContainer title="Staff List" description="This is Staff List">
      <DashboardCard>
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h4" fontWeight="bold" sx={{ color: "#103177" }}>
                Staff List
              </Typography>
            </Grid>
            <Grid item>
              <Grid container spacing={2} alignItems="center">
                <Grid item>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    component={Link}
                    to={Constants.API_PATH + "/users/export"}
                  >
                    Export Teacher
                  </Button>
                </Grid>
                <Grid item>
                  <Form
                    action={Constants.API_PATH + "/users/import"}
                    method="post"
                    encType="multipart/form-data"
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <Form.Label style={{ marginBottom: 0 }}>Upload File</Form.Label>
                    <input
                      type="file"
                      name="file"
                      accept=".xlsx"
                      onChange={(e) => setFile(e.target.value)}
                    />
                    <Button variant="contained" color="primary" size="small" type="submit">
                      Import
                    </Button>
                  </Form>
                </Grid>
                <Grid item>
                  <Button
                    color="primary"
                    variant="contained"
                    size="small"
                    component={Link}
                    to="/admin/staff_create"
                  >
                    Add Staff
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 700 }} aria-label="staff table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Id</StyledTableCell>
                    <StyledTableCell>User Name</StyledTableCell>
                    <StyledTableCell>Email</StyledTableCell>
                    <StyledTableCell>Mobile No</StyledTableCell>
                    <StyledTableCell>Status</StyledTableCell>
                    <StyledTableCell>Password</StyledTableCell>
                    <StyledTableCell>Send Mail</StyledTableCell>
                    <StyledTableCell>Action</StyledTableCell>
                  </TableRow>

                  {/* Filter row */}
                  <TableRow>
                    <TableCell>
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Filter Id"
                        value={filters.id}
                        onChange={onFilterChange("id")}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Filter Name"
                        value={filters.name}
                        onChange={onFilterChange("name")}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Filter Email"
                        value={filters.email}
                        onChange={onFilterChange("email")}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Filter Mobile"
                        value={filters.phone_no}
                        onChange={onFilterChange("phone_no")}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        select
                        fullWidth
                        label="Status"
                        value={filters.status}
                        onChange={onFilterChange("status")}
                      >
                        <MenuItem value="">All</MenuItem>
                        <MenuItem value="1">Active</MenuItem>
                        <MenuItem value="0">Inactive</MenuItem>
                      </TextField>
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Filter Password"
                        value={filters.text_password}
                        onChange={onFilterChange("text_password")}
                      />
                    </TableCell>
                    <TableCell /> {/* no filter for Send Mail */}
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => setFilters({ id: "", name: "", email: "", phone_no: "", status: "", text_password: "" })}
                      >
                        Clear Filters
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {paginatedStaffs.map((staff, idxOnPage) => {
                    const absoluteIndex = page * rowsPerPage + idxOnPage + 1; // shown Id
                    return (
                      <StyledTableRow key={staff.id}>
                        <StyledTableCell>{absoluteIndex}</StyledTableCell>
                        <StyledTableCell>{staff.name}</StyledTableCell>
                        <StyledTableCell>{staff.email}</StyledTableCell>
                        <StyledTableCell>{staff.phone_no}</StyledTableCell>
                        <StyledTableCell>
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "12px",
                              fontWeight: 600,
                              color: staff.status === 1 ? "#155724" : "#721c24",
                              backgroundColor: staff.status === 1 ? "#d4edda" : "#f8d7da",
                            }}
                          >
                            {staff.status === 1 ? "Active" : "Inactive"}
                          </span>
                        </StyledTableCell>
                        <StyledTableCell>{staff.text_password}</StyledTableCell>
                       <StyledTableCell>
  <Button
    variant="contained"
    color="secondary"
    size="small"
    fullWidth
    onClick={() => sendMail(staff.id)}
  >
    Mail
  </Button>
</StyledTableCell>
                      <StyledTableCell>
  <Stack direction="row" spacing={1}>
    <Button
      variant="contained"
      color="primary"
      size="small"
      onClick={() => openEditModal(staff)}
    >
      Edit
    </Button>
    <Button
      variant="contained"
      color="error"
      size="small"
      onClick={() => handleDelete(staff.id)}
    >
      Delete
    </Button>
  </Stack>
</StyledTableCell>
                      </StyledTableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {/* Fixed 10-per-page pagination */}
              <TablePagination
                rowsPerPageOptions={[10]}
                component="div"
                count={filteredStaffs.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
              />
            </TableContainer>
          </Grid>
        </Grid>
      </DashboardCard>

      {editModalOpen && editData && (
        <div className="modal-backdrop">
          <Paper
            elevation={6}
            sx={{
              width: 480,
              maxWidth: "95%",
              p: 4,
              borderRadius: "20px",
              bgcolor: "rgba(255, 255, 255, 0.95)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              backdropFilter: "blur(10px)",
              textAlign: "center",
              m: "auto",
            }}
          >
            <Typography variant="h5" fontWeight="bold" color="primary.main" gutterBottom>
              ✏️ Edit Staff Details
            </Typography>
            <Box component="form" noValidate autoComplete="off" sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Name"
                variant="outlined"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Phone"
                variant="outlined"
                value={editData.phone_no}
                onChange={(e) => setEditData({ ...editData, phone_no: e.target.value })}
                margin="normal"
              />
              <TextField
                fullWidth
                select
                label="Status"
                variant="outlined"
                value={editData.status}
                onChange={(e) => setEditData({ ...editData, status: parseInt(e.target.value) })}
                margin="normal"
              >
                <MenuItem value={1}>Active</MenuItem>
                <MenuItem value={0}>Inactive</MenuItem>
              </TextField>

              <Box mt={3} display="flex" justifyContent="space-between">
                <Button variant="contained" color="primary" onClick={handleUpdateSubmit} sx={{ borderRadius: 2, px: 4 }}>
                  💾 Save
                </Button>
                <Button variant="outlined" color="error" onClick={() => setEditModalOpen(false)} sx={{ borderRadius: 2, px: 4 }}>
                  ❌ Cancel
                </Button>
              </Box>
            </Box>
          </Paper>
        </div>
      )}
    </PageContainer>
  );
};

export default StaffList;
