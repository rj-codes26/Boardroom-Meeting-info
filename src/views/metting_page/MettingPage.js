import React, { } from "react";
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';
// components
import ButtonData from './components/Button';
import ProfileDetails from './components/ProfileDetails';
import './home.css'

function SamplePage() {
  
  // const autoRefresh = () => {
  //   window.location.reload();
  // };

  // useEffect(() => {
  //   const intervalId = setInterval(autoRefresh, 10000); // Refresh every 10 seconds (10000 milliseconds)

  //   return () => {
  //     clearInterval(intervalId); // Clean up the interval on component unmount
  //   };
  // }, []);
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
      <Box>
      <Grid container spacing={6}>
        <Grid item xs={12} lg={12}>
            <Grid container spacing={3}>
           
              <Grid item xs={12}  lg={12}>
                <ButtonData />
              
              </Grid>
              </Grid>
              </Grid>
              </Grid>
      </Box>
    </PageContainer>
  );
}

export default SamplePage;
