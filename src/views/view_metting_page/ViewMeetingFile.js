// import React, { useState } from 'react';
// import './App.css';
// import { Button, InputLabel } from '@mui/material';
// import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
// import PageContainer from '../../components/container/PageContainer';
// import { Grid, Box } from '@mui/material';
// import axios from 'axios';
// import * as Constants from '../../constants/Constants';
// import PptViewer from './components/FileViewer';

// // import FileViewer from './components/FileViewer';

// const App = () => {
//   const [showPopup, setShowPopup] = useState(true);
//   const [enteredPin, setEnteredPin] = useState('');
//   const [booking, setBooking] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const getFileUrl = (filePath) => `https://boardroom.sttar.in/storage/uploadedFiles/${filePath}`;

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!enteredPin) return alert("Please enter a passcode.");

//     setLoading(true);
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`);
//       const data = response.data[0]; // Extract first item from array

//       if (data && data.passcode === enteredPin) {
//         setBooking(data);
//         setShowPopup(false);
//       } else {
//         alert('Incorrect or expired passcode.');
//       }
//     } catch (error) {
//       console.error('Error verifying passcode:', error);
//       alert('Incorrect or expired passcode.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={`App ${showPopup ? 'blur-background' : ''}`}>
//       {showPopup && (
//         <div className="popup">
//           <form onSubmit={handleSubmit}>
//             <InputLabel style={{ fontSize: "16px", lineHeight: "50px", textTransform: "uppercase", fontWeight: "600", color: "#1c48c3" }}>
//               Enter the Passcode
//             </InputLabel>
//             <CustomTextField
//               type="password"
//               value={enteredPin}
//               onChange={(e) => setEnteredPin(e.target.value)}
//               disabled={loading}
//             /><br /><br />
//             <Button
//               color="primary"
//               variant="contained"
//               type="submit"
//               disabled={loading}
//               style={{ backgroundColor: "#0c54a0", width: "196px", height: "47px", fontSize: "20px", borderRadius: "10px" }}
//             >
//               {loading ? "Checking..." : "View File"}
//             </Button>
//           </form>
//         </div>
//       )}

//       {!showPopup && booking && (
//         <PageContainer title="File Viewer" description="View the protected file">
        
         
//           <Box style={{ backgroundColor: "#fff", padding: "20px" }}>
//                {/* <FileViewer/> */}
//             <Grid container spacing={4}>
//               <Grid item xs={12}>
//                 {booking.file && (
//                   <>
//                     {booking.file.endsWith('.pdf') && (
//                       <iframe
//                   src={`https://docs.google.com/gview?url=${getFileUrl(booking.file)}&embedded=true`}
//                   width="100%"
//                   height="600px"
//                   frameBorder="0"
//                   title="Google Viewer"
//                 />
                      
//                     )}
//                     {(booking.file.endsWith('.ppt') || booking.file.endsWith('.pptx')) && (
//                       <PptViewer fileUrl={getFileUrl(booking.file)} />
//                     )}
//                     {(booking.file.endsWith('.doc') || booking.file.endsWith('.docx')) && (
//                                             <iframe
//                             src={`https://docs.google.com/gview?url=${getFileUrl(booking.file)}&embedded=true`}
//                             width="100%"
//                             height="600px"
//                             frameBorder="0"
//                             title="Google Viewer"
//                           />
                     
//                     )}
//                     <Button
//                       href={getFileUrl(booking.file)}
//                       target="_blank"
//                       variant="outlined"
//                       style={{ marginTop: "16px" }}
//                     >
//                       Download File
//                     </Button>
//                   </>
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



// import React, { useState } from 'react';
// import './App.css';
// import { Button, InputLabel, Tabs, Tab, Box, Typography } from '@mui/material';
// import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
// import PageContainer from '../../components/container/PageContainer';
// import axios from 'axios';
// import * as Constants from '../../constants/Constants';

// const getFileUrl = (filePath) =>
//   `https://boardroom.sttar.in/storage/uploadedFiles/${filePath}`;

// const getFileExtension = (filename) => {
//   return filename?.split('.').pop().toLowerCase();
// };

// const App = () => {
//   const [showPopup, setShowPopup] = useState(true);
//   const [enteredPin, setEnteredPin] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedTab, setSelectedTab] = useState('pdf');

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!enteredPin) return alert('Please enter a passcode.');

//     setLoading(true);
//     try {
//       const response = await axios.get(
//         `${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`
//       );
//       const data = response.data;
//       if (data && data.length > 0) {
//         setFiles(data);
//         setShowPopup(false);
//       } else {
//         alert('Incorrect or expired passcode.');
//       }
//     } catch (error) {
//       console.error('Error verifying passcode:', error);
//       alert('Incorrect or expired passcode.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const categorizeFiles = () => {
//     const types = {
//       pdf: [],
//       doc: [],
//       xlsx: [],
//       ppt: [],
//       other: [],
//     };

//     files.forEach((item) => {
//       const ext = getFileExtension(item.file);
//       if (ext === 'pdf') types.pdf.push(item);
//       else if (ext === 'doc' || ext === 'docx') types.doc.push(item);
//       else if (ext === 'xls' || ext === 'xlsx') types.xlsx.push(item);
//       else if (ext === 'ppt' || ext === 'pptx') types.ppt.push(item);
//       else types.other.push(item);
//     });

//     return types;
//   };

//   const types = categorizeFiles();

//  const renderFile = (fileObj) => {
//   const ext = getFileExtension(fileObj.file);
//   const url = getFileUrl(fileObj.file);

//   if (['pdf', 'doc', 'docx', 'ppt', 'pptx'].includes(ext)) {
//     return (
//       <iframe
//         key={fileObj.id}
//         src={`https://docs.google.com/gview?url=${url}&embedded=true`}
//         width="100%"
//         height="600px"
//         frameBorder="0"
//         title={fileObj.file}
//       />
//     );
//   }

//   if (['xlsx', 'xls'].includes(ext)) {
//     return (
//       <iframe
//         key={fileObj.id}
//         src={`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(url)}`}
//         width="100%"
//         height="600px"
//         frameBorder="0"
//         title={fileObj.file}
//       />
//     );
//   }

//   return (
//     <Typography key={fileObj.id} color="error" sx={{ my: 2 }}>
//       No viewer for this file. You can{' '}
//       <a href={url} target="_blank" rel="noreferrer">
//         download it here
//       </a>.
//     </Typography>
//   );
// };

//   return (
//     <div className={`App ${showPopup ? 'blur-background' : ''}`}>
//       {showPopup && (
//         <div className="popup">
//           <form onSubmit={handleSubmit}>
//             <InputLabel style={{ fontSize: 16, fontWeight: 600, color: '#1c48c3' }}>
//               Enter the Passcode
//             </InputLabel>
//             <CustomTextField
//               type="password"
//               value={enteredPin}
//               onChange={(e) => setEnteredPin(e.target.value)}
//               disabled={loading}
//             />
//             <br />
//             <br />
//             <Button
//               variant="contained"
//               type="submit"
//               disabled={loading}
//               style={{
//                 backgroundColor: '#0c54a0',
//                 width: '196px',
//                 height: '47px',
//                 fontSize: '20px',
//                 borderRadius: '10px',
//               }}
//             >
//               {loading ? 'Checking...' : 'View File'}
//             </Button>
//           </form>
//         </div>
//       )}

//       {!showPopup && (
//         <PageContainer title="File Viewer" description="View Uploaded Files by Type">
//           <Box sx={{ backgroundColor: '#fff', padding: 3 }}>
//             <Tabs
//               value={selectedTab}
//               onChange={(e, newVal) => setSelectedTab(newVal)}
//               variant="scrollable"
//               scrollButtons="auto"
//               sx={{ mb: 2 }}
//             >
//               <Tab label={`PDF (${types.pdf.length})`} value="pdf" />
//               <Tab label={`DOC (${types.doc.length})`} value="doc" />
//               <Tab label={`XLSX (${types.xlsx.length})`} value="xlsx" />
//               <Tab label={`PPT (${types.ppt.length})`} value="ppt" />
//               <Tab label={`Other (${types.other.length})`} value="other" />
//             </Tabs>

//             {types[selectedTab].length > 0 ? (
//               types[selectedTab].map(renderFile)
//             ) : (
//               <Typography color="error" sx={{ mt: 4 }}>
//                 No {selectedTab.toUpperCase()} file uploaded.
//               </Typography>
//             )}
//           </Box>
//         </PageContainer>
//       )}
//     </div>
//   );
// };

// export default App;

// ViewFilePage.js
// import React, { useState } from 'react';
// import {
//   Box, Tabs, Tab, Typography, Button, InputLabel
// } from '@mui/material';
// import axios from 'axios';
// import PageContainer from '../../components/container/PageContainer';
// import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
// import * as Constants from '../../constants/Constants';
// import './App.css';
// import ExcelPreview from './ExcelPreview';
// import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
// import DescriptionIcon from '@mui/icons-material/Description';
// import TableChartIcon from '@mui/icons-material/TableChart';
// import SlideshowIcon from '@mui/icons-material/Slideshow';
// import FolderSharedIcon from '@mui/icons-material/FolderShared';
// import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
// // import PptPreview from './PptPreview';

// const getFileUrl = (filePath) => `https://boardroom.sttar.in/storage/uploadedFiles/${filePath}`;
// const getFileExtension = (filename) => filename?.split('.').pop().toLowerCase();

// const ViewFilePage = () => {
//   const [showPopup, setShowPopup] = useState(true);
//   const [enteredPin, setEnteredPin] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedTab, setSelectedTab] = useState('pdf');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!enteredPin) return alert('Please enter passcode');
//     setLoading(true);
//     try {
//       const res = await axios.get(`${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`);
//       const data = res.data;
//       if (Array.isArray(data) && data.length > 0) {
//         setFiles(data);
//         setShowPopup(false);
//       } else {
//         alert('No files found or passcode expired.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Failed to fetch files.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const categorizeFiles = () => {
//     const types = { pdf: [], doc: [], xlsx: [], ppt: [], mom: [], other: [] };
//     files.forEach(file => {
//       const ext = getFileExtension(file.file);
//       const name = file.file.toLowerCase();

//       if (ext === 'pdf') types.pdf.push(file);
//       else if (['doc', 'docx'].includes(ext)) types.doc.push(file);
//       else if (['xls', 'xlsx'].includes(ext)) types.xlsx.push(file);
//       else if (['ppt', 'pptx'].includes(ext)) types.ppt.push(file);
//       else if (name.includes('mom')) types.mom.push(file);
//       else types.other.push(file);

//     // Also push MOM from booking if available
//     if (file.bookings?.mom_file) {
//       types.mom.push({
//         ...file,
//         file: file.bookings.mom_file,
//         isBookingMom: true
//       });
//     }
//   });
//     return types;
//   };

//   const renderFile = (file) => {
//     const url = getFileUrl(file.file);
//     const ext = getFileExtension(file.file);

//     if (ext === 'pdf') {
//   return (
//     <Box key={file.id + (file.isBookingMom ? '-mom' : '')} sx={{ mb: 4 }}>
//       <Typography variant="subtitle1">
//         {file.isBookingMom
//           ? `Meeting MOM: ${file.bookings?.topic} (${file.bookings?.host_name})`
//           : file.file}
//       </Typography>
//       <iframe
//         src={url} // ✅ Plain PDF iframe
//         width="100%"
//         height="600px"
//         frameBorder="0"
//         title={file.file}
//       />
//     </Box>
//   );
// }

//     if (['doc', 'docx'].includes(ext)) {
//       return (
//         <Box key={file.id} sx={{ mb: 4 }}>
//           <Typography variant="subtitle1">{file.file}</Typography>
//           <iframe
//             src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
//             width="100%"
//             height="600px"
//             frameBorder="0"
//             title={file.file}
//           />
//         </Box>
//       );
//     }
//  if (['ppt', 'pptx'].includes(ext)) {
 
//   return (
//     <Box key={file.id} sx={{ mb: 4 }}>
//       <Typography variant="subtitle1">{file.file}</Typography>
//       <iframe
        
//           src={`https://docs.google.com/gview?url=${url}&embedded=true`}
//           width="100%"
//           height="600px"
//           frameBorder="0"
//           title={file.file}
          
//         />
//     </Box>
//   );
// }

// // if (['ppt', 'pptx'].includes(ext)) {
// //   return (
// //     <Box key={file.id} sx={{ mb: 4 }}>
// //       <Typography variant="subtitle1">{file.file}</Typography>
// //       <iframe
// //         src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
// //         width="100%"
// //         height="600px"
// //         frameBorder="0"
// //         title={file.file}
// //       />
// //     </Box>
// //   );
// // }



//     if (['xls', 'xlsx'].includes(ext)) {
//       return (
//         <Box key={file.id} sx={{ mb: 4 }}>
//           <Typography variant="subtitle1">{file.file}</Typography>
//           <ExcelPreview fileUrl={url} />
//         </Box>
//       );
//     }

//     return (
//       <Typography key={file.id} sx={{ color: 'red', my: 2 }}>
//         ❌ Cannot preview {ext.toUpperCase()}. <a href={url} target="_blank" rel="noreferrer">Download</a>
//       </Typography>
//     );
//   };

//   const fileTypes = categorizeFiles();

//   return (
//     <div className={`App ${showPopup ? 'blur-background container' : ''}`} style={{width:"100%!important"}}>
//       {showPopup && (
//         <div className="popup">
//           <form onSubmit={handleSubmit}>
//             <InputLabel>Enter the Passcode</InputLabel>
//             <CustomTextField
//               type="password"
//               value={enteredPin}
//               onChange={(e) => setEnteredPin(e.target.value)}
//               disabled={loading}
//             />
//             <br /><br />
//             <Button type="submit" variant="contained" disabled={loading}>
//               {loading ? 'Checking...' : 'View File'}
//             </Button>
//           </form>
//         </div>
//       )}

//       {!showPopup && (
//         <PageContainer title="File Viewer" description="Preview your files by type">
//           <Box sx={{ backgroundColor: '#fff', padding: 3 }}>
//             {/* <Tabs
//               value={selectedTab}
//               onChange={(e, val) => setSelectedTab(val)}
//               variant="scrollable"
//               scrollButtons="auto"
//               sx={{ mb: 2 }}
//             >
//               <Tab label={`PDF (${fileTypes.pdf.length})`} value="pdf" />
//               <Tab label={`DOC (${fileTypes.doc.length})`} value="doc" />
//               <Tab label={`XLSX (${fileTypes.xlsx.length})`} value="xlsx" />
//               <Tab label={`PPT (${fileTypes.ppt.length})`} value="ppt" />
//               <Tab label={`MOM (${fileTypes.mom.length})`} value="mom" />
//               <Tab label={`Other (${fileTypes.other.length})`} value="other" />
//             </Tabs> */}
//             <Tabs
//   value={selectedTab}
//   onChange={(e, val) => setSelectedTab(val)}
//   variant="scrollable"
//   scrollButtons="auto"
//   sx={{
//     mb: 3,
//     backgroundColor: '#f1f5f9',
//     borderRadius: 2,
//     padding: '6px 8px',
//     boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//     '& .MuiTab-root': {
//       textTransform: 'none',
//       minWidth: 140,
//       fontWeight: 'bold',
//       fontSize: 14,
//       borderRadius: 2,
//       mx: 0.5,
//       color: '#555',
//       backgroundColor: '#fff',
//       transition: '0.3s',
//       '&:hover': {
//         backgroundColor: '#e0ecff',
//         color: '#1976d2',
//         boxShadow: 'inset 0 0 0 2px #1976d2',
//       }
//     },
//     '& .Mui-selected': {
//       backgroundColor: '#1976d2',
//       color: '#fff !important',
//       boxShadow: 'inset 0 0 0 2px #1565c0',
//     },
//     '& .MuiTabs-indicator': {
//       display: 'none'
//     }
//   }}
// >
//   <Tab icon={<PictureAsPdfIcon />} iconPosition="start" label={`PDF (${fileTypes.pdf.length})`} value="pdf" />
//   <Tab icon={<DescriptionIcon />} iconPosition="start" label={`DOC (${fileTypes.doc.length})`} value="doc" />
//   <Tab icon={<TableChartIcon />} iconPosition="start" label={`XLSX (${fileTypes.xlsx.length})`} value="xlsx" />
//   <Tab icon={<SlideshowIcon />} iconPosition="start" label={`PPT (${fileTypes.ppt.length})`} value="ppt" />
//   <Tab icon={<FolderSharedIcon />} iconPosition="start" label={`MOM (${fileTypes.mom.length})`} value="mom" />
//   <Tab icon={<InsertDriveFileIcon />} iconPosition="start" label={`Other (${fileTypes.other.length})`} value="other" />
// </Tabs>


//             {fileTypes[selectedTab]?.length > 0 ? (
//               fileTypes[selectedTab].map(renderFile)
//             ) : (
//               <Typography color="error" sx={{ mt: 3 }}>
//                 No {selectedTab.toUpperCase()} files found.
//               </Typography>
//             )}
//           </Box>
//         </PageContainer>
//       )}
//     </div>
//   );
// };

// export default ViewFilePage;

// import React, { useState } from 'react';
// import {
//   Box, Tabs, Tab, Typography, Button, InputLabel
// } from '@mui/material';
// import axios from 'axios';
// import PageContainer from '../../components/container/PageContainer';
// import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
// import * as Constants from '../../constants/Constants';
// import './App.css';
// import ExcelPreview from './ExcelPreview';
// import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
// import DescriptionIcon from '@mui/icons-material/Description';
// import TableChartIcon from '@mui/icons-material/TableChart';
// import SlideshowIcon from '@mui/icons-material/Slideshow';
// import FolderSharedIcon from '@mui/icons-material/FolderShared';
// import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

// // ✅ Updated getFileUrl function for MOM
// const getFileUrl = (filePath) => {
//   if (filePath?.startsWith('moms/')) {
//     return `https://boardroom.sttar.in/storage/${filePath}`;
//   }
//   return `https://boardroom.sttar.in/storage/uploadedFiles/${filePath}`;
// };

// const getFileExtension = (filename) => filename?.split('.').pop().toLowerCase();

// const ViewFilePage = () => {
//   const [showPopup, setShowPopup] = useState(true);
//   const [enteredPin, setEnteredPin] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedTab, setSelectedTab] = useState('pdf');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!enteredPin) return alert('Please enter passcode');
//     setLoading(true);
//     try {
//       const res = await axios.get(`${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`);
//       const data = res.data;
//       if (Array.isArray(data) && data.length > 0) {
//         setFiles(data);
//         setShowPopup(false);
//       } else {
//         alert('No files found or passcode expired.');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Failed to fetch files.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Categorize + include booking MOM
//   const categorizeFiles = () => {
//     const types = { pdf: [], doc: [], xlsx: [], ppt: [], mom: [], other: [] };
//     files.forEach(file => {
//       const ext = getFileExtension(file.file);
//       const name = file.file.toLowerCase();

//       if (ext === 'pdf') types.pdf.push(file);
//       else if (['doc', 'docx'].includes(ext)) types.doc.push(file);
//       else if (['xls', 'xlsx'].includes(ext)) types.xlsx.push(file);
//       else if (['ppt', 'pptx'].includes(ext)) types.ppt.push(file);
//       else if (name.includes('mom')) types.mom.push(file);
//       else types.other.push(file);

//       if (file.bookings?.mom_file) {
//         types.mom.push({
//           ...file,
//           file: file.bookings.mom_file,
//           isBookingMom: true
//         });
//       }
//     });
//     return types;
//   };

//   // ✅ File Renderer
//   const renderFile = (file) => {
//     const url = getFileUrl(file.file);
//     const ext = getFileExtension(file.file);

//    if (ext === 'pdf') {
//   return (
//     <Box key={file.id + (file.isBookingMom ? '-mom' : '')} sx={{ mb: 4 }}>
//       <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
//         {file.isBookingMom
//           ? `Meeting MOM: ${file.bookings?.topic} (${file.bookings?.host_name})`
//           : file.file}
//       </Typography>
//       <iframe
//         src={`https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`}
//         width="100%"
//         height="600px"
//         frameBorder="0"
//         title={file.file}
//         allowFullScreen
//       />
//     </Box>
//   );
// }


//     if (['doc', 'docx'].includes(ext)) {
//       return (
//         <Box key={file.id} sx={{ mb: 4 }}>
//           <Typography variant="subtitle1">{file.file}</Typography>
//           <iframe
//             src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
//             width="100%"
//             height="600px"
//             frameBorder="0"
//             title={file.file}
//           />
//         </Box>
//       );
//     }

//     if (['ppt', 'pptx'].includes(ext)) {
//       return (
//         <Box key={file.id} sx={{ mb: 4 }}>
//           <Typography variant="subtitle1">{file.file}</Typography>
//           <iframe
//             src={`https://docs.google.com/gview?url=${url}&embedded=true`}
//             width="100%"
//             height="600px"
//             frameBorder="0"
//             title={file.file}
//           />
//         </Box>
//       );
//     }

//     if (['xls', 'xlsx'].includes(ext)) {
//       return (
//         <Box key={file.id} sx={{ mb: 4 }}>
//           <Typography variant="subtitle1">{file.file}</Typography>
//           <ExcelPreview fileUrl={url} />
//         </Box>
//       );
//     }

//     return (
//       <Typography key={file.id} sx={{ color: 'red', my: 2 }}>
//         ❌ Cannot preview {ext.toUpperCase()}. <a href={url} target="_blank" rel="noreferrer">Download</a>
//       </Typography>
//     );
//   };

//   const fileTypes = categorizeFiles();

//   return (
//     <div className={`App ${showPopup ? 'blur-background container' : ''}`} style={{ width: "100%!important" }}>
//       {showPopup && (
//         <div className="popup">
//           <form onSubmit={handleSubmit}>
//             <InputLabel>Enter the Passcode</InputLabel>
//             <CustomTextField
//               type="password"
//               value={enteredPin}
//               onChange={(e) => setEnteredPin(e.target.value)}
//               disabled={loading}
//             />
//             <br /><br />
//             <Button type="submit" variant="contained" disabled={loading}>
//               {loading ? 'Checking...' : 'View File'}
//             </Button>
//           </form>
//         </div>
//       )}

//       {!showPopup && (
//         <PageContainer title="File Viewer" description="Preview your files by type">
//           data
//           <Box sx={{ backgroundColor: '#fff', padding: 3 }}>
//             <Tabs
//               value={selectedTab}
//               onChange={(e, val) => setSelectedTab(val)}
//               variant="scrollable"
//               scrollButtons="auto"
//               sx={{
//                 mb: 3,
//                 backgroundColor: '#f1f5f9',
//                 borderRadius: 2,
//                 padding: '6px 8px',
//                 boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//                 '& .MuiTab-root': {
//                   textTransform: 'none',
//                   minWidth: 140,
//                   fontWeight: 'bold',
//                   fontSize: 14,
//                   borderRadius: 2,
//                   mx: 0.5,
//                   color: '#555',
//                   backgroundColor: '#fff',
//                   transition: '0.3s',
//                   '&:hover': {
//                     backgroundColor: '#e0ecff',
//                     color: '#1976d2',
//                     boxShadow: 'inset 0 0 0 2px #1976d2',
//                   }
//                 },
//                 '& .Mui-selected': {
//                   backgroundColor: '#1976d2',
//                   color: '#fff !important',
//                   boxShadow: 'inset 0 0 0 2px #1565c0',
//                 },
//                 '& .MuiTabs-indicator': {
//                   display: 'none'
//                 }
//               }}
//             >
//               <Tab icon={<PictureAsPdfIcon />} iconPosition="start" label={`PDF (${fileTypes.pdf.length})`} value="pdf" />
//               <Tab icon={<DescriptionIcon />} iconPosition="start" label={`DOC (${fileTypes.doc.length})`} value="doc" />
//               <Tab icon={<TableChartIcon />} iconPosition="start" label={`XLSX (${fileTypes.xlsx.length})`} value="xlsx" />
//               <Tab icon={<SlideshowIcon />} iconPosition="start" label={`PPT (${fileTypes.ppt.length})`} value="ppt" />
//               <Tab icon={<FolderSharedIcon />} iconPosition="start" label={`MOM (${fileTypes.mom.length})`} value="mom" />
//               <Tab icon={<InsertDriveFileIcon />} iconPosition="start" label={`Other (${fileTypes.other.length})`} value="other" />
//             </Tabs>

//             {fileTypes[selectedTab]?.length > 0 ? (
//               fileTypes[selectedTab].map(renderFile)
//             ) : (
//               <Typography color="error" sx={{ mt: 3 }}>
//                 No {selectedTab.toUpperCase()} files found.
//               </Typography>
//             )}
//           </Box>
//         </PageContainer>
//       )}
//     </div>
//   );
// };

// export default ViewFilePage;

import React, { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Button,
  InputLabel
} from '@mui/material';
import axios from 'axios';
import PageContainer from '../../components/container/PageContainer';
import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
import * as Constants from '../../constants/Constants';
import './App.css';
import ExcelPreview from './ExcelPreview';

import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import TableChartIcon from '@mui/icons-material/TableChart';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

// ✅ Function to generate full file URL
const getFileUrl = (filePath) => {
  if (!filePath) return '';
  if (filePath.startsWith('moms/')) {
    return `https://boardroom.sttar.in/storage/${filePath}`;
  }
  return `https://boardroom.sttar.in/storage/uploadedFiles/${filePath}`;
};

// ✅ Helper to extract extension
const getFileExtension = (filename) =>
  filename?.split('.').pop().toLowerCase();

const ViewFilePage = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [enteredPin, setEnteredPin] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState('pdf');

  // ✅ Verify passcode and fetch files
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!enteredPin) return alert('Please enter passcode');
    setLoading(true);
    try {
      const res = await axios.get(
        `${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`
      );
      const data = res.data;
      if (Array.isArray(data) && data.length > 0) {
        setFiles(data);
        setShowPopup(false);
      } else {
        alert('No files found or passcode expired.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to fetch files.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Categorize files with MOM priority detection
  const categorizeFiles = () => {
    const types = { pdf: [], doc: [], xlsx: [], ppt: [], mom: [], other: [] };

    files.forEach((file) => {
      const ext = getFileExtension(file.file);
      const name = file.file?.toLowerCase() || '';

      // ✅ MOM detection (folder or name)
      if (
        name.includes('moms/') ||
        name.includes('/moms') ||
        file.file_path?.includes('moms/')
      ) {
        types.mom.push(file);
      } else if (ext === 'pdf') {
        types.pdf.push(file);
      } else if (['doc', 'docx'].includes(ext)) {
        types.doc.push(file);
      } else if (['xls', 'xlsx'].includes(ext)) {
        types.xlsx.push(file);
      } else if (['ppt', 'pptx'].includes(ext)) {
        types.ppt.push(file);
      } else {
        types.other.push(file);
      }

      // ✅ Include MOM file from booking if available
      if (file.bookings?.mom_file) {
        types.mom.push({
          ...file,
          file: file.bookings.mom_file,
          isBookingMom: true
        });
      }
    });
    return types;
  };

  // ✅ Render file preview
  const renderFile = (file) => {
    const url = getFileUrl(file.file);
    const ext = getFileExtension(file.file);

    // ✅ MOM file handling (Excel or other)
    if (file.isBookingMom || url.includes('/moms/')) {
      return (
        <Box
          key={file.id + '-mom'}
          sx={{ mb: 4, borderBottom: '1px solid #eee', pb: 2 }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            📁 MOM File: {file.bookings?.topic || file.file}
          </Typography>
          {['xls', 'xlsx'].includes(ext) ? (
            <ExcelPreview fileUrl={url} />
          ) : (
            <iframe
              src={`https://docs.google.com/gview?url=${encodeURIComponent(
                url
              )}&embedded=true`}
              width="100%"
              height="600px"
              frameBorder="0"
              title={file.file}
              allowFullScreen
            />
          )}
        </Box>
      );
    }

    // ✅ PDF Preview
    if (ext === 'pdf') {
      return (
        <Box key={file.id} sx={{ mb: 4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {file.file}
          </Typography>
          <iframe
            src={`https://docs.google.com/gview?url=${encodeURIComponent(
              url
            )}&embedded=true`}
            width="100%"
            height="600px"
            frameBorder="0"
            title={file.file}
            allowFullScreen
          />
        </Box>
      );
    }

    // ✅ DOC/DOCX Preview
    if (['doc', 'docx'].includes(ext)) {
      return (
        <Box key={file.id} sx={{ mb: 4 }}>
          <Typography variant="subtitle1">{file.file}</Typography>
          <iframe
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
              url
            )}`}
            width="100%"
            height="600px"
            frameBorder="0"
            title={file.file}
          />
        </Box>
      );
    }

    // ✅ PPT Preview
    if (['ppt', 'pptx'].includes(ext)) {
      return (
        <Box key={file.id} sx={{ mb: 4 }}>
          <Typography variant="subtitle1">{file.file}</Typography>
          <iframe
            src={`https://docs.google.com/gview?url=${url}&embedded=true`}
            width="100%"
            height="600px"
            frameBorder="0"
            title={file.file}
          />
        </Box>
      );
    }

    // ✅ Excel Preview
    if (['xls', 'xlsx'].includes(ext)) {
      return (
        <Box key={file.id} sx={{ mb: 4 }}>
          <Typography variant="subtitle1">{file.file}</Typography>
          <ExcelPreview fileUrl={url} />
        </Box>
      );
    }

    // ✅ Fallback for unsupported
    return (
      <Typography key={file.id} sx={{ color: 'red', my: 2 }}>
        ❌ Cannot preview {ext.toUpperCase()}.{' '}
        <a href={url} target="_blank" rel="noreferrer">
          Download
        </a>
      </Typography>
    );
  };

  const fileTypes = categorizeFiles();

  return (
    <div
      className={`App ${showPopup ? 'blur-background container' : ''}`}
      style={{ width: '100%!important' }}
    >
      {showPopup && (
        <div className="popup">
          <form onSubmit={handleSubmit}>
            <InputLabel>Enter the Passcode</InputLabel>
            <CustomTextField
              type="password"
              value={enteredPin}
              onChange={(e) => setEnteredPin(e.target.value)}
              disabled={loading}
            />
            <br />
            <br />
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Checking...' : 'View File'}
            </Button>
          </form>
        </div>
      )}

      {!showPopup && (
        <PageContainer title="File Viewer" description="Preview your files by type">
          <Box sx={{ backgroundColor: '#fff', padding: 3 }}>
            <Tabs
              value={selectedTab}
              onChange={(e, val) => setSelectedTab(val)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                mb: 3,
                backgroundColor: '#f1f5f9',
                borderRadius: 2,
                padding: '6px 8px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                '& .MuiTab-root': {
                  textTransform: 'none',
                  minWidth: 140,
                  fontWeight: 'bold',
                  fontSize: 14,
                  borderRadius: 2,
                  mx: 0.5,
                  color: '#555',
                  backgroundColor: '#fff',
                  transition: '0.3s',
                  '&:hover': {
                    backgroundColor: '#e0ecff',
                    color: '#1976d2',
                    boxShadow: 'inset 0 0 0 2px #1976d2'
                  }
                },
                '& .Mui-selected': {
                  backgroundColor: '#1976d2',
                  color: '#fff !important',
                  boxShadow: 'inset 0 0 0 2px #1565c0'
                },
                '& .MuiTabs-indicator': {
                  display: 'none'
                }
              }}
            >
              <Tab
                icon={<PictureAsPdfIcon />}
                iconPosition="start"
                label={`PDF (${fileTypes.pdf.length})`}
                value="pdf"
              />
              <Tab
                icon={<DescriptionIcon />}
                iconPosition="start"
                label={`DOC (${fileTypes.doc.length})`}
                value="doc"
              />
              <Tab
                icon={<TableChartIcon />}
                iconPosition="start"
                label={`XLSX (${fileTypes.xlsx.length})`}
                value="xlsx"
              />
              <Tab
                icon={<SlideshowIcon />}
                iconPosition="start"
                label={`PPT (${fileTypes.ppt.length})`}
                value="ppt"
              />
              <Tab
                icon={<FolderSharedIcon />}
                iconPosition="start"
                label={`MOM (${fileTypes.mom.length})`}
                value="mom"
              />
              <Tab
                icon={<InsertDriveFileIcon />}
                iconPosition="start"
                label={`Other (${fileTypes.other.length})`}
                value="other"
              />
            </Tabs>

            {fileTypes[selectedTab]?.length > 0 ? (
              fileTypes[selectedTab].map(renderFile)
            ) : (
              <Typography color="error" sx={{ mt: 3 }}>
                No {selectedTab.toUpperCase()} files found.
              </Typography>
            )}
          </Box>
        </PageContainer>
      )}
    </div>
  );
};

export default ViewFilePage;


