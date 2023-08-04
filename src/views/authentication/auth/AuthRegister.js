import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import { Stack } from '@mui/system';
import * as ApiService from '../../../service/ApiService';
import { useAuthDispatch} from '../../../Context/context';

const AuthRegister = ({ title, subtitle, subtext }) => {
  const [name, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [phone_no, setPhoneNo] = useState("");
  const [email, setEmail] = useState();
  const [error, setError] = useState(null);
  const [passwordError, setPasswordError] = useState(false)
  const [nameError, setNameError] = useState(false)
  const dispatch = useAuthDispatch();
  const navigate = useNavigate();
  
  const doRegister = async () => {
        setNameError(false)
        setPasswordError(false)

        if (email == '') {
          setNameError(true)
      }
      
        if (password == '') {
            setPasswordError(true)
        }
 
    console.log('username-', name, '-password-', password);

    let req = {
      email: email,
      password: password,
      name: name,
      phone_no: phone_no,
      role_id: 2,
    };

    let response = await ApiService.doRegister(dispatch, req);
    if (response != null && response.success == true) {
      navigate('/auth/login');
    }
  };

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  const handleChange = (event) => {
    const { value } = event.target;
    setEmail(value);
  
    if (!isValidEmail(value)) {
      setError('Email is invalid');
    } else {
      setError(null);
    }
  };

  return (
    <>
      {title ? (
        <Typography fontWeight="700" variant="h2" mb={1}>
          {title}
        </Typography>
      ) : null}

      {subtext}

      <Box>
        <Stack mb={7}>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="name"
            mb="5px"
          >
            Name
          </Typography>
          <CustomTextField
         
            id="name"
            onChange={({ target }) => setUserName(target.value)}
            variant="outlined"
            fullWidth  
            value={name}
            error={nameError}
          />

          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="phone_no"
            mb="5px"
          >
            Mobile No
          </Typography>
          <CustomTextField
            id="phone_no"
            onChange={({ target }) => setPhoneNo(target.value)}
            variant="outlined"
            fullWidth  
          />

          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="email"
            mb="5px"
            mt="25px"
          >
            Email Address
          </Typography>
          <CustomTextField
            id="email"
            onChange={handleChange}
            variant="outlined"
            fullWidth  
           
          > {error && <h2 style={{color: 'red'}}>{error}</h2>}</CustomTextField>

          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="password"
            mb="5px"
            mt="25px"
          >
            Password
          </Typography>
          <CustomTextField
            id="password"
            onChange={({ target }) => setPassword(target.value)}
            variant="outlined"
            fullWidth 
            value={password}
            error={passwordError}
          />
        </Stack>
        <Button
          color="primary"
          variant="contained"
          size="large"
          fullWidth
          component={Link}
          type="submit"
          onClick={() => {
            doRegister();
          }}
        >
          Sign In
        </Button>
      </Box>
      {subtitle}
    </>
  );
};

export default AuthRegister;
