import React from 'react';
import { Box, AppBar, Toolbar, styled, Stack, IconButton, Badge, Button } from '@mui/material';
import PropTypes from 'prop-types';

// components
import Profile from './Profile';
import { IconBellRinging, IconMenu } from '@tabler/icons';
import { Link } from 'react-router-dom';
import './NavBar.css';

const Header = (props) => {

  // const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  // const lgDown = useMediaQuery((theme) => theme.breakpoints.down('lg'));


  const isLoggedIn = false;
  return (
  //   <nav className="navbar">
  //   <ul className="nav-list">
  //     <li className="nav-item">
  //       <Link to="/" className="nav-link">Home</Link>
  //     </li>
  //     <li className="nav-item">
  //       <Link to="/about" className="nav-link">About</Link>
  //     </li>
  //     <li className="nav-item">
  //       {isLoggedIn ? (
  //         // If the user is logged in, show a link to the user's profile or dashboard.
  //         <Link to="/dashboard" className="nav-link">Dashboard</Link>
  //       ) : (
  //         // If the user is not logged in, show a link to the login page.
  //         <Link to="/login" className="nav-link">Login</Link>
  //       )}
  //     </li>
  //   </ul>
  // </nav>
  <header class="header">
  <nav>
    <div class="logo">
      <a href="index.html">Humayun.<span>K</span></a>
    </div>
    <input type="checkbox" id="menu-toggle"/>
    
    <label for="menu-toggle" class="menu-icon">&#9776;</label>
    <ul class="menu">
     <li> <Link to="/" className="nav-link">Home</Link></li>
     <li> <Link to="/" className="nav-link">Home</Link></li>
     <li> <Link to="auth/login" className="nav-link">Login</Link></li>
    </ul>
  </nav>
</header>
  );
};

Header.propTypes = {
  sx: PropTypes.object,
};

export default Header;
