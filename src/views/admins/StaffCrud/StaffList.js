import React, { useEffect, useState } from "react";
import {
  Typography,
  Button,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  FormGroup,
  FormControl,
  Grid,
  Box,
} from "@mui/material";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TablePagination from "@mui/material/TablePagination";
import { styled } from "@mui/material/styles";
import axios from "axios";
import Swal from "sweetalert2";
import * as Constants from "../../../constants/Constants";
import PageContainer from "../../../components/container/PageContainer";
import DashboardCard from "../../../components/shared/DashboardCard";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";

const StaffList = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [, setFile] = useState("");
  const [staffs, setStaffs] = useState([]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#103a77', // Changed to requested color
      color: theme.palette.common.white,
      fontWeight: "bold",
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

  useEffect(() => {
    fetchStaffs();
  }, []);

  const fetchStaffs = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/staffs`);
      setStaffs(response.data);
    } catch (error) {
      console.error("Error fetching staffs:", error);
    }
  };

  const sendMail = async (id) => {
    await axios
      .get(Constants.API_PATH + "/send-mail/" + id)
      .then(({ data }) => {
        Swal.fire({
          icon: "success",
          text: data.message,
        });
      })
      .catch(({ response: { data } }) => {
        Swal.fire({
          text: data.message,
          icon: "error",
        });
      });
  };

  return (
    <PageContainer title="Staff List" description="This is Staff List">
      <DashboardCard>
        {/* Header Controls */}
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h4" fontWeight="bold" sx={{ color: '#103177' }}>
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
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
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
                    to="/staff_create"
                  >
                    Add Staff
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* Table */}
        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <StyledTableCell>Id</StyledTableCell>
                <StyledTableCell>User Name</StyledTableCell>
                <StyledTableCell>Email</StyledTableCell>
                <StyledTableCell>Mobile No</StyledTableCell>
                <StyledTableCell>Password</StyledTableCell>
                <StyledTableCell>Send Mail</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {staffs
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((staff, index) => (
                  <StyledTableRow key={staff.id}>
                    <StyledTableCell>{page * rowsPerPage + index + 1}</StyledTableCell>
                    <StyledTableCell>{staff.name}</StyledTableCell>
                    <StyledTableCell>{staff.email}</StyledTableCell>
                    <StyledTableCell>{staff.phone_no}</StyledTableCell>
                    <StyledTableCell>{staff.text_password}</StyledTableCell>
                    <StyledTableCell>
                      <FormGroup>
                        <FormControl>
                          <Button
                            color="primary"
                            variant="contained"
                            size="small"
                            onClick={() => sendMail(staff.id)}
                          >
                            Send Mail
                          </Button>
                        </FormControl>
                      </FormGroup>
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[10, 25, 100]}
          component="div"
          count={staffs.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </DashboardCard>
    </PageContainer>
  );
};

export default StaffList;
