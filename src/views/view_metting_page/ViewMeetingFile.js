import React, { useState,useEffect} from "react";
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import * as Constants from '../../constants/Constants';
import samplePDF from "./mozilla.pdf";
import PdfViewer from "./components/PdfViewer";

function SamplePage() {
    const [bookings, setBookings] = useState([]);
  const autoRefresh = () => {
    window.location.reload();
  };
  const getFileNameFromPath = (filePath) => {
    // Replace 'your_server_url' with the actual URL of the server where the files are stored.
    return `http://localhost:8000/storage/uploadedFiles/${filePath}`;
  };
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(autoRefresh, 10000); // Refresh every 10 seconds (10000 milliseconds)

    return () => {
      clearInterval(intervalId); // Clean up the interval on component unmount
    };
  }, []);
  
  return (
    <PageContainer title="Sample Page" description="this is Sample page" >

      <br/>
      <Box style={{backgroundColor:"fff",height: "400px"}}>
        <Grid container spacing={4}>
        <Grid item xs={12} lg={12}>
            <Grid container >
            {bookings.map((booking) => (
                <div key={booking.id}>
                <PdfViewer file={samplePDF}></PdfViewer>
                <iframe src={getFileNameFromPath(booking.file)} width="1200px" height="600px" allowfullscreen webkitallowfullscreen></iframe></div>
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
      <br/> <br/>
      <br/>
      <br/>
  
    </PageContainer>
  );
}

export default SamplePage;
