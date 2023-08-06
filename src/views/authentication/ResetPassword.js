import React from 'react';
import { Grid, Box, Card, Stack, Typography } from '@mui/material';

// components
import PageContainer from '../../components/container/PageContainer';
// import Logo from '../../layouts/full/shared/logo/Logo';
import AuthLogin from './auth/ResetPassword';

const ResetPassword = () => {
  
  return (
    <PageContainer title="Reset Password" description="this is Login page">
      <Box
        sx={{
          position: 'relative',
          '&:before': {
            content: '""',
          
            backgroundSize: '400% 400%',
            animation: 'gradient 15s ease infinite',
            position: 'absolute',
            height: '100%',
            width: '100%',
            opacity: '0.3',
          },
        }}
      >
        <Grid container spacing={0} justifyContent="center" sx={{ height: '60vh' }}>
         
            <Card elevation={6} sx={{ p: 4, zIndex: 1, width: '100%', maxWidth: '500px' }}>
              <Box display="flex" alignItems="center" justifyContent="center">
                {/* <Logo /> */}
                <Typography variant="h3" mb={1} style={{textAlign:"center",color:"#0c54a0",fontSize:"35px"}}>Reset Password</Typography>
              </Box>
              <br/>
              <AuthLogin
                subtext={
                  <Typography variant="subtitle1" textAlign="center" color="textSecondary" mb={1}>
                    {/* Your Social Campaigns */}
                  </Typography>
                }
                subtitle={
                  <Stack direction="row" spacing={1} justifyContent="center" mt={3}>
                    <Typography color="textSecondary" variant="h6" fontWeight="500">
                      {/* New to Modernize? */}
                    </Typography>
                   
                  </Stack>
                }
              />
            </Card>
          {/* </Grid> */}
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default ResetPassword;
