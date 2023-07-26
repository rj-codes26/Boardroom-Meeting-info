import React from 'react';
import { Typography } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import { Grid, Box } from '@mui/material';
// components
import SalesOverview from './components/SalesOverview';
import YearlyBreakup from './components/YearlyBreakup';
import RecentTransactions from './components/RecentTransactions';
import ProductPerformance from './components/ProductPerformance';
import Blog from './components/Blog';
import DailyCalender from './components/DailyCalender';
import ProfileDetails from './components/ProfileDetails';
const SamplePage = () => {
  return (
    <PageContainer title="Sample Page" description="this is Sample page">

      
      <br/>
      <Box>
        <Grid container spacing={6}>
        <Grid item xs={12} lg={12}>
            <Grid container spacing={3}>
              <Grid item xs={12}  lg={6}>
                <ProfileDetails />
              </Grid>
              <Grid item xs={12}  lg={6}>
                <DailyCalender />
              </Grid>
            </Grid>
          </Grid> 
          
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default SamplePage;
