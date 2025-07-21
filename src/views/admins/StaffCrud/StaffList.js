import React, { useEffect, useState } from "react";
import { Typography, Button,Table,TableBody,TableHead,TableRow,TableContainer,Paper,FormGroup,FormControl,Box} from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import axios from 'axios';
import Swal from 'sweetalert2'
import * as Constants from '../../../constants/Constants';
import PageContainer from '../../../components/container/PageContainer';
import DashboardCard from '../../../components/shared/DashboardCard';
import { Grid} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from "react-router-dom";
import TablePagination from '@mui/material/TablePagination';
import Form from 'react-bootstrap/Form';

const StaffList = () => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [, setFile] = useState("")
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
  
  const [staffs, setStaffs] = useState([]);

  useEffect(() => {
    fetchStaffs();
  }, []);

  const fetchStaffs = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/staffs`);
      setStaffs(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  

  

  // send email 

  const sendMail = async (id) => {
    await axios.get(Constants.API_PATH + '/send-mail/'+id).then(({ data }) => {
      Swal.fire({
        icon: "success",
        text: data.message
      })
      // fetchBookings()
    }).catch(({ response: { data } }) => {
      Swal.fire({
        text: data.message,
        icon: "error"
      })
    })
  }


  return (
    <PageContainer title="Staff List" description="This is Staff List">
      <DashboardCard >
          {/* <Grid item xs={12} lg={12}>
            <Grid container spacing={3}>
              <Grid item xs={4}  lg={2}>
              <Typography variant="h4" mb={1}>Staff List</Typography> </Grid>
              <Grid item xs={4}  lg={2}>
              <Button color="success" size="small" variant="contained" component={Link} to={Constants.API_PATH+"/users/export"}>
                EXPORT TEACHER
                </Button>
              </Grid>
             
             
              <Grid item xs={4}  lg={5}>
              <Form action={Constants.API_PATH+"/users/import"} method="post" enctype="multipart/form-data" >
                    <Form.Label>Upload File</Form.Label>
                    <Grid item xs={6}  lg={2}>
                    <input  className="" type="file" name="file" accept=".xlsx" onChange={(event)=>{
                                setFile(event.target.value)

                              }} />
                </Grid>
                <Grid item xs={4}  lg={2}> 
                   
                    <Button color="primary" variant ="contained" size="small" type="submit" style={{ width: "100%" }}>
                    Import
                  </Button>
                 </Grid>
                   
                  </Form>
              
              </Grid>
              <Grid item xs={6}  lg={2}>
              <Button color="primary" variant="contained" size="small" fullWidth component={Link} to="/staff_create">
              Add Staff
            </Button>
           
            
              </Grid>
            </Grid>
          </Grid> */}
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
                    to="/admin/staff_create"
                  >
                    Add Staff
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
          <br/>
      <Grid container spacing={2}>
          <Grid item xs={12}>
            
          <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead className="thead-color">
            <TableRow>
              <StyledTableCell className="thead-padding">Id</StyledTableCell>
              <StyledTableCell className="thead-padding">User Name</StyledTableCell>
              <StyledTableCell className="thead-padding">Email</StyledTableCell>
              <StyledTableCell className="thead-padding">Mobile No</StyledTableCell>
              <StyledTableCell className="thead-padding">Password</StyledTableCell>
              <StyledTableCell className="thead-padding">Send Mail</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {staffs.map((staff, index) => (
              <StyledTableRow key={staff.id}>
                <StyledTableCell>{++index}</StyledTableCell>
                <StyledTableCell>{staff.name}</StyledTableCell>
                <StyledTableCell>{staff.email}</StyledTableCell>
                <StyledTableCell>{staff.phone_no}</StyledTableCell>
                <StyledTableCell>{staff.text_password}</StyledTableCell>
            
             
                <StyledTableCell>
                <FormGroup>
                <FormControl sx={{ m: 1, minWidth: 80 }}>
                     
                   <br/>
                    <div className="col-md-6" style={{width:"180px"}}> 
                    <Button color="primary" variant="contained" onClick={() => {sendMail(staff.id) }}>Send Mail</Button>

                      {/* <Button color="primary" variant="contained" onclick={()=>sendMail(booking.id)} onClick={() => updateBookingStatus(booking.id)}>Update Status</Button> */}
                    </div>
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
        count={staffs.length}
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

export default StaffList;
