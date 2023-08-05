// import React, { useState, useEffect } from "react";
// import PageContainer from '../../components/container/PageContainer';
// import { Grid, Box } from '@mui/material';
// import axios from 'axios';
// import * as Constants from '../../constants/Constants';
// import { useParams } from 'react-router-dom';
// // Import the correct PowerPointView component from the appropriate location
// import PowerPointView from './components/PowerPointView';

// function SamplePage() {
//   const { id } = useParams();
//   const [bookings, setBookings] = useState([]);

//   const autoRefresh = () => {
//     window.location.reload();
//   };

//   const filePath1 ='http://3.108.66.9/storage/uploadedFiles/0436c98b-7d3f-42c9-97f4-037c3089a430.ppt'; 

//   const getFileNameFromPath = (filePath) => {
//     // Replace 'your_server_url' with the actual URL of the server where the files are stored.
//     return `http://3.108.66.9/storage/uploadedFiles/${filePath}`;
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time/${id}`); // Corrected URL concatenation
//       setBookings(response.data);
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     }
//   };

//   useEffect(() => {
//     const intervalId = setInterval(autoRefresh, 160000); // Refresh every 10 seconds (10000 milliseconds)

//     return () => {
//       clearInterval(intervalId); // Clean up the interval on component unmount
//     };
//   }, []);

//   return (
//     <PageContainer title="Sample Page" description="this is Sample page">
//       <br/>
//       <Box style={{backgroundColor: "fff", height: "400px"}}>
//         <Grid container spacing={4}>
//           <Grid item xs={12} lg={12}>
//           <p>Hii</p>
//           {/* Make sure the PowerPointView component is correctly implemented */}
//           <PowerPointView src={filePath1} />
//             <Grid container>
//               {bookings.map((booking) => (
//                 <div key={booking.id}>
//                   {/* Check that the URL is valid and CORS is not causing issues */}
//                   <iframe src={getFileNameFromPath(booking.file)} width="1200px" height="600px" allowfullscreen webkitallowfullscreen></iframe>
//                 </div>
//               ))}
//             </Grid>
//           </Grid> 
//         </Grid>
//       </Box>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//     </PageContainer>
//   );
// }

// export default SamplePage;

import React, { useState } from 'react';
import './App.css';
import { Button, InputLabel, FormGroup ,TableRow} from '@mui/material';
import { useNavigate } from "react-router-dom";
import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import Form from 'react-bootstrap/Form';

const App = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [enteredPin, setEnteredPin] = useState('');
  const correctPin = '1234'; // Replace with your desired pincode

  const handlePinChange = (event) => {
    setEnteredPin(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (enteredPin === correctPin) {
      setShowPopup(false);
    } else {
      // Handle incorrect pincode, e.g., show an error message
      alert('Incorrect pincode. Please try again.');
      setEnteredPin('');
    }
  };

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
    <div className={`App ${showPopup ? 'blur-background' : ''}`}>
      {showPopup && (
        <div className="popup">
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

          <form onSubmit={handleSubmit}>
            <h2>Please enter the pincode:</h2>
            <input
              type="password"
              value={enteredPin}
              onChange={handlePinChange}
            />
            <Button
                  color="primary"
                  variant="contained"
                  type="submit" // Make sure this is set to "submit"
                  style={{ backgroundColor: "#0c54a0", width: "280px",marginTop:"47px", height: "47px", fontSize: "20px", borderRadius: "10px", marginLeft: "20px" }}
                >
                  View File
                </Button>
          </form>
        </div>
      )}
      {!showPopup && <h1>Page content displayed after pincode match!</h1>}
    </div>
  );
};

export default App;


