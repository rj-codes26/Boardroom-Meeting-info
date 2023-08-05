import React, { useEffect, useState } from "react";
import { Grid, Typography, Button, InputLabel, FormGroup ,TableRow} from '@mui/material';
import ProfileImg from '../../../assets/images/profile/open-folder-folder-with-documents-document-protection-concept_183665-104.avif';
import './DailyCalendar.css';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';
import Form from 'react-bootstrap/Form';
import { useNavigate } from "react-router-dom";
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';


const ProfileDetails = () => {
  const [bookings, setBookings] = useState([]);
  const [passcode, setPasscode] = useState([]);
  const navigate = useNavigate();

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
      const response = await axios.get(`${Constants.API_PATH}/today_current_bookings`);
      setBookings(response.data);
      console.log("ds", response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const correctPasscode = "1213";
  const id = 1;
  const viewMeetings = async (event) => {
    event.preventDefault(); // Prevent form submission from refreshing the page
    console.log("View File button clicked");
    console.log("Entered passcode:", passcode);
    console.log("Correct passcode:", correctPasscode);

    if (passcode === correctPasscode) {
      console.log("Passcode is correct. Navigating to view_file", correctPasscode);
      navigate('/view_file/' + id);
    } else if (passcode !== correctPasscode) {
      console.log("Passcode is incorrect. Navigating to boardroom_view", correctPasscode);
      navigate('/boardroom_view');
    }
  };


  return (
    <>
      <Grid style={{ marginTop: "40px", height: "88px" }}>
        <Grid container spacing={2} style={{ backgroundColor: "#fff", borderRadius: "0px", background: "linear-gradient(135deg, rgb(254 254 254) 0%, rgb(254 254 254) 100%)", boxShadow: "rgb(254 254 254) 0px 0px 15px 0px" }}>

          <Grid item xs={16} lg={6}>
            <br />
            {bookings.length > 0 ? (
              bookings.map((product) => (
                <div key={product.id}>
                  <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "35px" }}>Meeting Presently Underway</Typography>
                  <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "24px", marginLeft: "8px" }}>Date: <span>{product.date}</span> - Time: <span>{product.start_time} | {product.end_time}</span></Typography>
                  <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", marginLeft: "46px" }}>Topic: {product.topic}</Typography>
                  <Typography variant="h3" mb={1} style={{ textAlign: "left", color: "#0c54a0", lineHeight: "65px", marginLeft: "46px" }}>By: {product.users.name}</Typography>
                </div>
              ))
            ) : (
              <Typography variant="h3" mb={1} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "65px", fontSize: "35px" }}>No Meeting Presently Underway</Typography>
            )}

          </Grid>

          <Grid item xs={8} lg={6}>
            <img src={ProfileImg} alt="img" style={{ marginTop: "-17px", height: "400px" }} />

            <Form onSubmit={viewMeetings} >
            <StyledTableRow >
                <StyledTableCell>
                <FormGroup controlId="Topic" >
                <InputLabel id="demo-simple-select-disabled-label" style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Enter the Passcode</InputLabel>
                <CustomTextField
                  name="passcode"
                  type="text"
                  value={passcode}
                  onChange={(event) => {
                    console.log("Entered passcode:", event.target.value);
                    setPasscode(event.target.value);
                  }}
                />
                 </FormGroup>
                </StyledTableCell>
                <StyledTableCell>  <Button
                  color="primary"
                  variant="contained"
                  type="submit" // Make sure this is set to "submit"
                  style={{ backgroundColor: "#0c54a0", width: "280px",marginTop:"47px", height: "47px", fontSize: "20px", borderRadius: "10px", marginLeft: "20px" }}
                >
                  View File
                </Button></StyledTableCell>
                </StyledTableRow>
              
              
             
            </Form>

          </Grid>
        </Grid>
      </Grid>
      <br />
      <br />
    </>
  );
};

export default ProfileDetails;
