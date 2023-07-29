import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    FormGroup,
    FormControlLabel,
    Button,
    Stack,
    Checkbox
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import * as ApiService from '../../../service/ApiService';


const AuthLogin = ({ title, subtitle, subtext }) => {

    //const [loginState, setLoginState] = useState({username:'',password:''});
    const [username,setUserName] = useState();
    const [password,setPassword] = useState();
   const navigate = useNavigate();
    const doLogin = async()=>{
        console.log("username-",username,"-password-",password);

        let req = {
            email:username,
            password:password
        }
        const userWithToken = await ApiService.checkLogin(req);
        console.log("User fetched-", userWithToken);
        if(userWithToken !== undefined){
            saveUserInLocalStorage(userWithToken);
            navigateToDashboard(userWithToken);
            
        }
    }

    const saveUserInLocalStorage =(userWithToken)=>{
        //save in local storage
        
    }

    const navigateToDashboard = (userWithToken)=>{
        let userRole = userWithToken.user.roles.name;
        console.log(userRole);
        if("staff"==userRole){
            //navigate to  staff dashboard page
            navigate('/staff_dashboard')
        }
        else if("admin" == userRole){
            //navigate to admin dasboard page
            navigate('/staff_dashboard')
            // navigate('/dashboard')
        }

    }

   

    return(
    <>
        {title ? (
            <Typography fontWeight="700" variant="h2" mb={1}>
               Login
            </Typography>
        ) : null}

        {subtext}

        <Stack>
            <Box>
                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='username' mb="5px">Username</Typography>
                <CustomTextField id="username" onChange={({target})=> setUserName(target.value)} variant="outlined" fullWidth />
            </Box>
            <Box mt="25px">
                <Typography variant="subtitle1"
                    fontWeight={600} component="label" htmlFor='password' mb="5px" >Passsword</Typography>
                <CustomTextField id="password" type="password" onChange={({target})=> setPassword(target.value)} variant="outlined" fullWidth />
            </Box>
            <Stack justifyContent="space-between" direction="row" alignItems="center" my={2}>
                <FormGroup>
                    <FormControlLabel
                        control={<Checkbox defaultChecked />}
                        label="Remeber this Device"
                    />
                </FormGroup>
                {/* <Typography
                    component={Link}
                    to="/"
                    fontWeight="500"
                    sx={{
                        textDecoration: 'none',
                        color: 'primary.main',
                    }}
                >
                    Forgot Password ?
                </Typography> */}
            </Stack>
        </Stack>
        <Box>
            <Button
                color="primary"
                variant="contained"
                size="large"
                fullWidth
                component={Link}
                
                type="submit"
                onClick={() => {
                   doLogin()
                  }}
            >
                Sign In
            </Button>
        </Box>
        {subtitle}
    </>
);
                };
export default AuthLogin;