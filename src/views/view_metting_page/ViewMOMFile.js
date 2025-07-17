// import React, { useState } from 'react';
// import './App.css';
// import { Button, InputLabel } from '@mui/material';
// import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
// import PageContainer from '../../components/container/PageContainer';
// import { Grid, Box } from '@mui/material';
// import axios from 'axios';
// import * as Constants from '../../constants/Constants';
// import PptViewer from './components/FileViewer';

// const App = () => {
//   const [showPopup, setShowPopup] = useState(true);
//   const [enteredCode, setEnteredCode] = useState('');
//   const [bookings, setBookings] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleCodeChange = (event) => {
//     setEnteredCode(event.target.value);
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!enteredCode) return alert("Please enter a valid code.");

//     try {
//       setLoading(true);
//       const response = await axios.get(`${Constants.API_PATH}/get-file_by_mom/${enteredCode}`);
//       setBookings(response.data);
//       setShowPopup(false);
//     } catch (error) {
//       alert('Invalid MoM Code or no file found.');
//       console.error("Fetch error:", error);
//       setEnteredCode('');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getFileUrl = (filePath) => `http://35.154.18.182/storage/${filePath}`;

//   return (
//     <div className={`App ${showPopup ? 'blur-background' : ''}`}>
//       {showPopup && (
//         <div className="popup">
//           <form onSubmit={handleSubmit}>
//             <InputLabel
//               style={{
//                 fontSize: "16px",
//                 lineHeight: "50px",
//                 textTransform: "uppercase",
//                 fontWeight: "600",
//                 color: "#1c48c3"
//               }}
//             >
//               Enter MoM Code
//             </InputLabel>
//             <CustomTextField
//               type="text"
//               value={enteredCode}
//               onChange={handleCodeChange}
//               disabled={loading}
//             /><br /><br />
//             <Button
//               color="primary"
//               variant="contained"
//               type="submit"
//               disabled={loading}
//               style={{
//                 backgroundColor: "#0c54a0",
//                 width: "196px",
//                 height: "47px",
//                 fontSize: "20px",
//                 borderRadius: "10px"
//               }}
//             >
//               {loading ? "Loading..." : "View File"}
//             </Button>
//           </form>
//         </div>
//       )}

//       {!showPopup && (
//         <PageContainer title="MoM File Viewer" description="Minutes of Meeting Viewer">
//           <Box style={{ backgroundColor: "#fff", padding: "20px" }}>
//             <Grid container spacing={4}>
//               <Grid item xs={12}>
//                 {bookings?.mom_file ? (
//                   <>
//                     {bookings.mom_file.endsWith('.pdf') && (
//                       <iframe
//                         src={getFileUrl(bookings.mom_file)}
//                         width="100%"
//                         height="600px"
//                         title="PDF Viewer"
//                       />
//                     )}

//                     {(bookings.mom_file.endsWith('.ppt') || bookings.mom_file.endsWith('.pptx')) && (
//                       <PptViewer fileUrl={getFileUrl(bookings.mom_file)} />
//                     )}

//                     {(bookings.mom_file.endsWith('.doc') || bookings.mom_file.endsWith('.docx')) && (
//                       <iframe
//                         src={`https://view.officeapps.live.com/op/embed.aspx?src=${getFileUrl(bookings.mom_file)}`}
//                         width="100%"
//                         height="600px"
//                         title="DOC Viewer"
//                       />
//                     )}

//                     <Button
//                       href={getFileUrl(bookings.mom_file)}
//                       target="_blank"
//                       variant="outlined"
//                       style={{ marginTop: "16px" }}
//                     >
//                       Download File
//                     </Button>
//                   </>
//                 ) : (
//                   <p>No MoM file found.</p>
//                 )}
//               </Grid>
//             </Grid>
//           </Box>
//         </PageContainer>
//       )}
//     </div>
//   );
// };

// export default App;



import React, { useState } from 'react';
import './App.css';
import { Button, InputLabel } from '@mui/material';
import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
import PageContainer from '../../components/container/PageContainer';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import * as Constants from '../../constants/Constants';

const isMobileOrTablet = /android|ipad|iphone|ipod/i.test(navigator.userAgent);

const App = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [enteredCode, setEnteredCode] = useState('');
  const [bookings, setBookings] = useState({});
  const [loading, setLoading] = useState(false);

  const getFileUrl = (filePath) => `http://35.154.18.182/storage/${filePath}`;

  const handleCodeChange = (event) => {
    setEnteredCode(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!enteredCode) return alert("Please enter a valid code.");

    try {
      setLoading(true);
      const response = await axios.get(`${Constants.API_PATH}/get-file_by_mom/${enteredCode}`);
      const fileData = response.data;

      if (fileData?.mom_file) {
        setBookings(fileData);
        setShowPopup(false);

        // Auto-open on tablet/mobile
        if (isMobileOrTablet) {
          const fileUrl = getFileUrl(fileData.mom_file);
          window.open(fileUrl, '_blank');
        }
      } else {
        alert("No file found.");
      }
    } catch (error) {
      alert('Invalid MoM Code or no file found.');
      console.error("Fetch error:", error);
      setEnteredCode('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`App ${showPopup ? 'blur-background' : ''}`}>
      {showPopup && (
        <div className="popup">
          <form onSubmit={handleSubmit}>
            <InputLabel
              style={{
                fontSize: "16px",
                lineHeight: "50px",
                textTransform: "uppercase",
                fontWeight: "600",
                color: "#1c48c3"
              }}
            >
              Enter MoM Code
            </InputLabel>
            <CustomTextField
              type="text"
              value={enteredCode}
              onChange={handleCodeChange}
              disabled={loading}
            /><br /><br />
            <Button
              color="primary"
              variant="contained"
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: "#0c54a0",
                width: "196px",
                height: "47px",
                fontSize: "20px",
                borderRadius: "10px"
              }}
            >
              {loading ? "Loading..." : "View File"}
            </Button>
          </form>
        </div>
      )}

      {!showPopup && !isMobileOrTablet && (
        <PageContainer title="MoM File Viewer" description="Minutes of Meeting Viewer">
          <Box style={{ backgroundColor: "#fff", padding: "20px" }}>
            <Grid container spacing={4}>
              <Grid item xs={12}>
                {bookings?.mom_file ? (
                  <>
                    {bookings.mom_file.endsWith('.pdf') && (
                      <iframe
                        src={getFileUrl(bookings.mom_file)}
                        width="100%"
                        height="600px"
                        title="PDF Viewer"
                      />
                    )}

                    {(bookings.mom_file.endsWith('.docx') || bookings.mom_file.endsWith('.doc')) && (
                     <iframe
  src={`https://docs.google.com/gview?url=${getFileUrl(bookings.mom_file)}&embedded=true`}
  width="100%"
  height="600px"
  frameBorder="0"
  title="Google Viewer"
/>
                    )}

                    {(bookings.mom_file.endsWith('.ppt') || bookings.mom_file.endsWith('.pptx')) && (
                      <iframe
  src={`https://docs.google.com/gview?url=${getFileUrl(bookings.mom_file)}&embedded=true`}
  width="100%"
  height="600px"
  frameBorder="0"
  title="Google Viewer"
/>
                    )}

                    <Button
                      href={getFileUrl(bookings.mom_file)}
                      target="_blank"
                      variant="outlined"
                      style={{ marginTop: "16px" }}
                    >
                      Download File
                    </Button>
                  </>
                ) : (
                  <p>No MoM file found.</p>
                )}
              </Grid>
            </Grid>
          </Box>
        </PageContainer>
      )}
    </div>
  );
};

export default App;
