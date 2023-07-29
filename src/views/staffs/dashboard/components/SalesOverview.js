import React from 'react';

import DashboardCard from '../../../../components/shared/DashboardCard';

import { Typography } from '@mui/material';

const SalesOverview = () => {

    // select
   
    return (

        <DashboardCard title="" >
            <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",lineHeight:" 50px"}}>Welcome To the Jaipuria Board Room Booking System</Typography>
          
            {/* <Chart
                options={optionscolumnchart}
                series={seriescolumnchart}
                type="bar"
                height="370px"
            /> */}
        </DashboardCard>
    );
};

export default SalesOverview;
