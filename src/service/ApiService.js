import * as ApiUriPath from '../constants/ApiUriPath'; 
import axios from 'axios';
import swal from 'sweetalert';
import { loginUser, logout } from '../Context/action';


export const checkLogin = async (dispatch,req)=>{
        let res = null;
        //let dispatch = useAuthDispatch();
        try{
        const response = await loginUser(dispatch,req);
        if(response.status==200){
          //console.log("Response-",response);
          return response.user;
        }
        if(response.error){
          swal(response.error);
          return;
        }
      }catch(error){
        console.log(error);
      }
      
}

export const doLogout = (dispatch)=>{
  let res = null;
  //let dispatch = useAuthDispatch();
  try{
  const response = logout(dispatch);
  if(response.status=='LOGOUT_OK'){
    //console.log("Response-",response);
    return response.status;
  }
}catch(error){
  console.log(error);
}
}

export const doRegister = async(dispatch,req)=>{
  let res = null;
  //let dispatch = useAuthDispatch();
  try{
  const response = await axios.post(ApiUriPath.getUri(ApiUriPath.REGISTER_USER),req).then(({data})=>{
    res = data;
  }).catch(({response})=>{
    console.log("Error - ",response);
  });
}catch(error){
  console.log(error);
}
return res;
}

