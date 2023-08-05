import React, { useState, useEffect } from "react";
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import * as Constants from '../../constants/Constants';
import { useParams } from 'react-router-dom';
// Import the correct PowerPointView component from the appropriate location
import PowerPointView from './components/PowerPointView';

function SamplePage() {
  const { id } = useParams();
  const [bookings, setBookings] = useState([]);

  const autoRefresh = () => {
    window.location.reload();
  };

  const filePath1 ='http://3.108.66.9/storage/uploadedFiles/0436c98b-7d3f-42c9-97f4-037c3089a430.ppt'; 

  const getFileNameFromPath = (filePath) => {
    // Replace 'your_server_url' with the actual URL of the server where the files are stored.
    return `http://3.108.66.9/storage/uploadedFiles/${filePath}`;
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time/${id}`); // Corrected URL concatenation
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(autoRefresh, 160000); // Refresh every 10 seconds (10000 milliseconds)

    return () => {
      clearInterval(intervalId); // Clean up the interval on component unmount
    };
  }, []);

  return (
    <PageContainer title="Sample Page" description="this is Sample page">
      <br/>
      <Box style={{backgroundColor: "fff", height: "400px"}}>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={12}>
          <p>Hii</p>
          {/* Make sure the PowerPointView component is correctly implemented */}
          <PowerPointView src={filePath1} />
            <Grid container>
              {bookings.map((booking) => (
                <div key={booking.id}>
                  {/* Check that the URL is valid and CORS is not causing issues */}
                  <iframe src={getFileNameFromPath(booking.file)} width="1200px" height="600px" allowfullscreen webkitallowfullscreen></iframe>
                </div>
              ))}
            </Grid>
          </Grid> 
        </Grid>
      </Box>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
    </PageContainer>
  );
}

export default SamplePage;
