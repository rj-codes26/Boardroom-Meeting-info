import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import { Stack } from '@mui/system';
import * as Constants from '../../../constants/Constants';
import * as ApiService from '../../../service/ApiService';
import { useAuthDispatch, useAuthState } from '../../../Context/context';

const AuthRegister = ({ title, subtitle, subtext }) => {
  const [name, setUserName] = useState();
  const [password, setPassword] = useState();
  const [phone_no, setPhoneNo] = useState();
  const [email, setEmail] = useState();
  const [validationError, setValidationError] = useState({});
  const dispatch = useAuthDispatch();
  const navigate = useNavigate();
  const doRegister = async () => {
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
            onChange={({ target }) => setEmail(target.value)}
            variant="outlined"
            fullWidth
          />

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
