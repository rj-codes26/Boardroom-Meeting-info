import React from 'react';
import { Box, AppBar, styled,  } from '@mui/material';
import PropTypes from 'prop-types';
// components
import './NavBar.css';
import ProfileImg from '../../../assets/images/logos/logo-2.png';
 const Header = () => {

  // const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  // const lgDown = useMediaQuery((theme) => theme.breakpoints.down('lg'));
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    boxShadow: 'none',
    background: theme.palette.background.paper,
    justifyContent: 'center',
    backdropFilter: 'blur(4px)',
    [theme.breakpoints.up('lg')]: {
      minHeight: '70px',
    },
  })); 

    {/* A JSX comment */}

  return (
    <AppBarStyled position="sticky" color="default">
      <div className="header">
     <nav>
    <div className="logo">
    <Box display="flex" justifyContent="center" alignItems="center">
    <img src={ProfileImg} alt="img" style={{ width: '50%', height: 'auto' }} />
    </Box>
      {/* <a href="index.html">Humayun.<span>K</span></a> */}
    </div> 
    {/* <input type="checkbox" id="menu-toggle"/> */}
    
    {/* <label for="menu-toggle" class="menu-icon">&#9776;</label> */}
    {/* <ul class="menu">
     <li> <Link to="/" className="nav-link">Home</Link></li>
     <li> <Link to="/" className="nav-link">Home</Link></li>
     <li> <Link to="auth/login" className="nav-link">Login</Link></li>
    </ul>  */}
   </nav>
   </div>
  </AppBarStyled>
  

  );
};

Header.propTypes = {
  sx: PropTypes.object,
};

export default Header;
