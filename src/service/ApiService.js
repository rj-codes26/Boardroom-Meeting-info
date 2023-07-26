import * as ApiUriPath from '../constants/ApiUriPath'; 
import axios from 'axios';
import swal from 'sweetalert'
export const checkLogin = async (req)=>{
        let res = null;
        const response = await axios.post(ApiUriPath.getUri(ApiUriPath.USER_LOGIN),req).then(({data})=>{
            console.log("data",data)
            return data;

          }).catch(({response})=>{
            if(response.data.errors.length>0){
              //setValidationError(response.data.errors)
              console.log("response-",response);
              let errorStr = '';
              response.data.errors.forEach(element => {
                console.log("element",element);
                errorStr = errorStr.concat(element);
              });
              swal(errorStr);
            }
          });

          return response;
         
}