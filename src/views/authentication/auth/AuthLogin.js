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
import {useAuthDispatch, useAuthState} from '../../../Context/context';

const AuthLogin = ({ title, subtitle, subtext }) => {

    //const [loginState, setLoginState] = useState({username:'',password:''});
    const [username,setUserName] = useState();
    const [password,setPassword] = useState();
    const dispatch = useAuthDispatch();

   const navigate = useNavigate();
    const doLogin = async()=>{
        console.log("username-",username,"-password-",password);

        let req = {
            email:username,
            password:password
        }
        const user = await ApiService.checkLogin(dispatch,req);
        console.log("User fetched-", user);
        if(user !== undefined){
            navigateToDashboard(user);  
        }
    }

    const navigateToDashboard = (user)=>{
        let userRole = user.roles.name;
        if("staff"==userRole){
            //navigate to  staff dashboard page
            navigate('/staff_dashboard')
        }
        else if("admin" == userRole){
            //navigate to admin dasboard page
            navigate('/dashboard')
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