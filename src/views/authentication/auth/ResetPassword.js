// import React, {  useState } from "react";
// import {
//     Box,
//     Typography,
//     Button,
//     Stack,
// } from '@mui/material';
// import { Link, useNavigate } from 'react-router-dom';

// import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
// import * as ApiService from '../../../service/ApiService';
// import {useAuthDispatch} from '../../../Context/context';

// const AuthReset = ({ title, subtitle, subtext }) => {

//     //const [loginState, setLoginState] = useState({username:'',password:''});
//     const [username,setUserName] = useState();
//     const dispatch = useAuthDispatch();

//    const navigate = useNavigate();
//     const doLogin = async()=>{
//         console.log("username-",username);

//         let req = {
//             email:username,
//             password:password
//         }
//         const user = await ApiService.checkLogin(dispatch,req);
//         console.log("User fetched-", user);
//         if(user !== undefined){
//             navigateToDashboard(user);  
//         }
//     }

//     const navigateToDashboard = (user)=>{
//         let userRole = user.roles.name;
//         if("staff"==userRole){
//             //navigate to  staff dashboard page
//             navigate('/staff_dashboard')
//         }
//         else if("admin" == userRole){
//             //navigate to admin dasboard page
//             navigate('/dashboard')
//             // navigate('/dashboard')
//         }

//     }

   

//     return(
//     <>
//         {title ? (
//             <Typography fontWeight="700" variant="h2" mb={1}>
//                Login
//             </Typography>
//         ) : null}

//         {subtext}

//         <Stack>
//             <Box>
//                 <Typography variant="subtitle1"
//                     fontWeight={600} component="label" htmlFor='username' mb="5px">Enter Your Email</Typography>
//                 <CustomTextField id="username" onChange={({target})=> setUserName(target.value)} variant="outlined" fullWidth />
//             </Box>

               
               
            
//         </Stack>
//         <Box>
//             <Button
//                 color="primary"
//                 variant="contained"
//                 size="large"
//                 fullWidth
//                 component={Link}
                
//                 type="submit"
//                 onClick={() => {
//                    doLogin()
//                   }}
//             >
//                 Sign In
//             </Button>
//         </Box>
//         {subtitle}
//     </>
// );
//                 };
// export default AuthReset;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useHistory to handle redirection
import * as Constants from '../../../constants/Constants';
import {Button,Typography,Box} from '@mui/material';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOTP] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showResetForm, setShowResetForm] = useState(false);
  const navigate = useNavigate(); // Define the history object for redirection

  const handleSendOTP = async (e) => {
    e.preventDefault();

    try {
      // Make API call to the Laravel backend to send OTP to the user's email
      const response = await fetch(Constants.API_PATH+'/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('OTP sent to your email. Please check your inbox.');
        setShowResetForm(true);
      } else {
        setMessage(data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      // Make API call to the Laravel backend to verify OTP and reset password
      const response = await fetch(Constants.API_PATH+'/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp, newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Password reset successful.');

        // Redirect to the login page after a delay of 2 seconds (adjust as needed)
        setTimeout(() => {
          navigate('/auth/login');
        }, 2000);
      } else {
        setMessage(data.message || 'Password reset failed.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div>
      {!showResetForm ? (
        <form onSubmit={handleSendOTP}>
              <Box>
          <div>
          
            <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor='username' mb="5px">Enter Your Email</Typography>
            <CustomTextField
            fullWidth
            variant="outlined"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
           
          </div>
          <br/>
          <div>
          <Button color="primary" variant="contained" size="large" type="submit" fullWidth>Send Otp</Button>
           
          </div>
          </Box>
          {message && <p>{message}</p>}
        </form>
      ) : (
        <form onSubmit={handleResetPassword}>
          <div>
          <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor='username' mb="5px">OTP:</Typography>
          
            <CustomTextField
            fullWidth
            variant="outlined"
              type="text"
              value={otp}
              onChange={(e) => setOTP(e.target.value)}
              required
            />
          </div>
          <div>
          <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor='username' mb="5px">New Password:</Typography>
            <label>New Password:</label>
            <CustomTextField
            fullWidth
            variant="outlined"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <div>
          <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor='username' mb="5px">Confirm Password:</Typography>
            <label>Confirm Password:</label>
            <CustomTextField
            fullWidth
            variant="outlined"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <br/>
          <div>
            <Button color="primary" variant="contained" size="large" type="submit" fullWidth>Reset Password</Button>
          </div>
          {message && <p>{message}</p>}
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
