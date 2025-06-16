import { Outlet } from "react-router-dom";
import Header from './header/Header';
import { styled, Container, Box } from '@mui/material';
const HeaderLayout = () => {
  const React = require('react');
  // const MainWrapper = styled('div')(() => ({
  //   display: 'flex',
  //   minHeight: '117vh',
  //   width: '100%',
  // }));

  return(
  
  <>
  
  <Header/>
  <MainWrapper
      className='mainwrapper'
      style={{backgroundColor:"#e6eff4"}}>
  <Container sx={{
          paddingTop: "40px",
          width: '1600px',
        }}
         >
  <Box >
            <Outlet />
          </Box>
          </Container>
          </MainWrapper>
  </>
  );
}

export default HeaderLayout;
