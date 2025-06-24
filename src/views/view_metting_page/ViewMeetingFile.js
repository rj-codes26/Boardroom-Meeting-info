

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

//   );
// }

// export default SamplePage;

import React, { useState,useEffect } from 'react';
import './App.css';
import { Button, InputLabel} from '@mui/material';
import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import * as Constants from '../../constants/Constants';
// Import the correct PowerPointView component from the appropriate location
import PptViewer from './components/FileViewer';



const App = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [enteredPin, setEnteredPin] = useState('');
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchCurrentFile();
  }, []);

  const fetchCurrentFile = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time`); // Corrected URL concatenation
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };
  

const pin = bookings;
console.log("pin",pin.passcode)
  const correctPin = pin.passcode; // Replace with your desired pincode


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

  

 
  return (
    <div className={`App ${showPopup ? 'blur-background' : ''}`}>
      {showPopup && (
        <div className="popup">

          <form onSubmit={handleSubmit}>
          <InputLabel id="demo-simple-select-disabled-label" style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>Enter the Passcode</InputLabel>
            <CustomTextField
              type="password"
              value={enteredPin}
              onChange={handlePinChange}
            /><br/>
            <br/>
            <Button
                  color="primary"
                  variant="contained"
                  type="submit" // Make sure this is set to "submit"
                  style={{ backgroundColor: "#0c54a0", width: "196px", height: "47px", fontSize: "20px", borderRadius: "10px"}}
                >
                  View File
                </Button>
          </form>
        </div>
      )}
      {!showPopup &&  <PageContainer title="Sample Page" description="this is Sample page">
      <Box style={{backgroundColor: "fff", height: "400px"}}>
                 <Grid container spacing={4}>
           <Grid item xs={24} lg={24}>
          <PptViewer />
          {/* Make sure the PowerPointView component is correctly implemented */}
        
          
          </Grid> 
        </Grid>
      </Box>
    
    </PageContainer>}
    </div>
  );
};

export default App;


