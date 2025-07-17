import React from 'react';
import { Box, AppBar, styled } from '@mui/material';
import PropTypes from 'prop-types';
import ProfileImg from '../../../assets/images/logos/logo-2.png';
import { Link } from 'react-router-dom';

const Header = () => {
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    boxShadow: 'none',
    background: 'rgb(12, 84, 160)',
    justifyContent: 'center',
    backdropFilter: 'blur(4px)',
    [theme.breakpoints.up('lg')]: {
      minHeight: '70px',
    },
  }));

 
  const buttonStyle = {
    backgroundColor: 'rgb(12, 84, 160)',
    color: 'white',
    textDecoration: 'none',
    padding: '10px 10px',
    fontSize: '16px',
    fontWeight: 500,
    borderRadius: '10px',
    display: 'inline-block',
    marginLeft: '16px',
  };

  return (
    <AppBarStyled position="sticky" color="default">
      <div className="header">
        <nav>
         <Box display="flex" alignItems="center" justifyContent="space-between" px={3}>
            {/* Logo Section */}
            <Box display="flex" alignItems="center">
              <img src={ProfileImg} alt="Logo" style={{ width: '60%', height: 'auto' }} />
            </Box>

            {/* Inline styled buttons */}
            <Box display="flex" alignItems="center">
              <Link to="/" style={buttonStyle}>Home</Link>
              <Link to="/ViewMeeting" style={buttonStyle}>View Meeting</Link>
               <Link to="/view_file" style={buttonStyle}>View File</Link>
              {/* <Link to="/view_mom" style={buttonStyle}>View MOM</Link> */}
              <Link to="/auth/login" style={buttonStyle}>Login</Link>
            </Box>
          </Box>
        </nav>
      </div>
    </AppBarStyled>
  );
};

Header.propTypes = {
  sx: PropTypes.object,
};

export default Header;