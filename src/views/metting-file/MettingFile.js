import React, { useNavigate,useState } from "react";
import { Typography } from '@mui/material';
import PageContainer from '../../components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import * as ApiService from '../../service/ApiService';
import * as Constants from '../../constants/Constants';
import axios from 'axios';
import Swal from 'sweetalert2'
import { Grid,Button} from '@mui/material';
import Form from 'react-bootstrap/Form';

const MettingFileUpload = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] =useState(null);
  const [validationError,setValidationError] = useState({})
  const userWithToken = ApiService.checkLogin;
  console.log("User fetchedxcs-", userWithToken);
  
  const handleSubmit = async(event) => {
    event.preventDefault()
    const formData = new FormData();
    formData.append("selectedFile", selectedFile);

    await axios.post(Constants.API_PATH+'/upload_file', formData).then(({data})=>{
      // console.log('shdghsd');
      Swal.fire({
        icon:"success",
        text:data.message
      })
      navigate('/metting_file');
     
      //  navigate("/")
    }).catch(({response})=>{
      if(response.status===422){
        setValidationError(response.data.errors)
      }else{
        Swal.fire({
          text:response.data.message,
          icon:"error"
        })
      }
    })
  }

  const handleFileSelect = (event) => {
    setSelectedFile(event.target.files[0])
  }  


  return (
    <PageContainer title="Sample Page" description="this is Sample page">

      <DashboardCard title="Sample Page">
        <Typography>This is a sample page</Typography>
        
    <Grid container spacing={2}>
          <Grid item xs={12}>
       
                {
                  Object.keys(validationError).length > 0 && (
                    <div className="row">
                      <div className="col-md-12">
                        <div className="alert alert-danger">
                          <ul className="mb-0">
                            {
                              Object.entries(validationError).map(([key, value])=>(
                                <li key={key}>{value}</li>   
                              ))
                            }
                          </ul>
                        </div>
                      </div>
                    </div>
                  )
                }
                
                <Form onSubmit={ handleSubmit} >
                <Grid container spacing={3}>
                <input type="file" onChange={handleFileSelect}/>
      <input type="submit" value="Upload File" />
                    
                     </Grid>
                     <br/>
                    
                     
                      <br/><br/>
                          <Button variant="contained" color="primary" 
                          fullWidth type="submit">
                            Save
                          </Button>
                      
                </Form>
        </Grid>
        </Grid>
      </DashboardCard>
    </PageContainer>
  );
};

export default MettingFileUpload ;
