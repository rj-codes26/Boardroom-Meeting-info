import React, { useEffect} from "react";
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';

// components

import ProfileDetails from './components/ProfileDetails';


function SamplePage() {
  
  const autoRefresh = () => {
    window.location.reload();
  };

  useEffect(() => {
    const intervalId = setInterval(autoRefresh, 90000); // Refresh every 10 seconds (10000 milliseconds)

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
            <Grid container spacing={3}>
           
              <Grid item xs={12}  lg={12}>
                {/* <DailyCalender /> */}
                <ProfileDetails />
              
              </Grid>
             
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
