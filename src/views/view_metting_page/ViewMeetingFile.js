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

//   const getFileUrl = (filePath) => `http://35.154.18.182/storage/uploadedFiles/${filePath}`;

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
//   `http://35.154.18.182/storage/uploadedFiles/${filePath}`;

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
import React, { useState, useEffect } from 'react';
import {
  Box, Tabs, Tab, Typography, Button, InputLabel, MenuItem, Select, FormControl
} from '@mui/material';
import * as XLSX from 'xlsx';
import axios from 'axios';
import PageContainer from '../../components/container/PageContainer';
import CustomTextField from '../../components/forms/theme-elements/CustomTextField';
import * as Constants from '../../constants/Constants';
import './App.css';

const getFileUrl = (filePath) => `http://35.154.18.182/storage/uploadedFiles/${filePath}`;
const getFileExtension = (filename) => filename?.split('.').pop().toLowerCase();

const ExcelPreview = ({ fileUrl }) => {
  const [workbook, setWorkbook] = useState(null);
  const [selectedSheet, setSelectedSheet] = useState('');
  const [sheetData, setSheetData] = useState([]);

  useEffect(() => {
    const loadExcel = async () => {
      try {
        const response = await fetch(fileUrl);
        const buffer = await response.arrayBuffer();
        const wb = XLSX.read(buffer, { type: 'array' });
        setWorkbook(wb);
        const firstSheet = wb.SheetNames[0];
        setSelectedSheet(firstSheet);
        setSheetData(XLSX.utils.sheet_to_json(wb.Sheets[firstSheet], { header: 1 }));
      } catch (err) {
        console.error('Failed to read Excel:', err);
      }
    };
    loadExcel();
  }, [fileUrl]);

  const handleSheetChange = (e) => {
    const sheet = e.target.value;
    setSelectedSheet(sheet);
    setSheetData(XLSX.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1 }));
  };

  if (!workbook || sheetData.length === 0) return <Typography>Loading Excel preview...</Typography>;

  return (
    <div style={{ overflowX: 'auto', maxHeight: '500px' }}>
      <FormControl fullWidth margin="normal">
        <InputLabel>Select Sheet</InputLabel>
        <Select value={selectedSheet} onChange={handleSheetChange}>
          {workbook.SheetNames.map((name) => (
            <MenuItem key={name} value={name}>{name}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <tbody>
          {sheetData.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} style={{
                  border: '1px solid #ccc', padding: 6, textAlign: 'left', fontSize: 14
                }}>
                  {cell || ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ViewFilePage = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [enteredPin, setEnteredPin] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState('pdf');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!enteredPin) return alert('Please enter passcode');
    setLoading(true);
    try {
      const res = await axios.get(`${Constants.API_PATH}/get-file_by_current_time?passcode=${enteredPin}`);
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

 const categorizeFiles = () => {
  const types = { pdf: [], doc: [], xlsx: [], ppt: [], mom: [], other: [] };
  files.forEach(file => {
    const ext = getFileExtension(file.file);
    const name = file.file.toLowerCase();

    if (ext === 'pdf') types.pdf.push(file);
    else if (['doc', 'docx'].includes(ext)) types.doc.push(file);
    else if (['xls', 'xlsx'].includes(ext)) types.xlsx.push(file);
    else if (['ppt', 'pptx'].includes(ext)) types.ppt.push(file);
    else if (name.includes('mom')) types.mom.push(file); // handles files like mom.docx or mom.pdf
    else types.other.push(file);
  });
  return types;
};


  // const renderFile = (file) => {
  //   const url = getFileUrl(file.file);
  //   const ext = getFileExtension(file.file);

  //   if (['pdf', 'doc', 'docx', 'ppt', 'pptx'].includes(ext)) {
  //     return (
  //       <iframe
  //         key={file.id}
  //         src={`https://docs.google.com/gview?url=${url}&embedded=true`}
  //         width="100%" height="600px"
  //         frameBorder="0"
  //         title={file.file}
  //       />
  //     );
  //   }

  //   if (['xls', 'xlsx'].includes(ext)) {
  //     return (
  //       <Box key={file.id} sx={{ mb: 4 }}>
  //         <Typography variant="subtitle1">{file.file}</Typography>
  //         <ExcelPreview fileUrl={url} />
  //       </Box>
  //     );
  //   }

  //   return (
  //     <Typography key={file.id} sx={{ color: 'red', my: 2 }}>
  //       No preview available. <a href={url} target="_blank" rel="noreferrer">Download</a>
  //     </Typography>
  //   );
  // };

  const renderFile = (file) => {
  const url = getFileUrl(file.file);
  const ext = getFileExtension(file.file);

  // Use Google Viewer for PDFs
  if (ext === 'pdf') {
    return (
      <Box key={file.id} sx={{ mb: 4 }}>
        <Typography variant="subtitle1">{file.file}</Typography>
        <iframe
          src={`https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`}
          width="100%"
          height="600px"
          frameBorder="0"
          title={file.file}
        />
      </Box>
    );
  }

  // Use Microsoft Office Viewer for DOC, PPT, XLSX
  if (['doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx'].includes(ext)) {
    return (
      <Box key={file.id} sx={{ mb: 4 }}>
        <Typography variant="subtitle1">{file.file}</Typography>
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
          width="100%"
          height="600px"
          frameBorder="0"
          title={file.file}
        />
      </Box>
    );
  }

  // If Microsoft viewer fails, fallback ExcelPreview (for XLSX only)
  if (['xls', 'xlsx'].includes(ext)) {
    return (
      <Box key={file.id} sx={{ mb: 4 }}>
        <Typography variant="subtitle1">{file.file}</Typography>
        <ExcelPreview fileUrl={url} />
      </Box>
    );
  }

  // Fallback download option
  return (
    <Typography key={file.id} sx={{ color: 'red', my: 2 }}>
      No preview available. <a href={url} target="_blank" rel="noreferrer">Download</a>
    </Typography>
  );
};

  const fileTypes = categorizeFiles();

  return (
    <div className={`App ${showPopup ? 'blur-background' : ''}`}>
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
            <br /><br />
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
  sx={{ mb: 2 }}
>
  <Tab label={`PDF (${fileTypes.pdf.length})`} value="pdf" />
  <Tab label={`DOC (${fileTypes.doc.length})`} value="doc" />
  <Tab label={`XLSX (${fileTypes.xlsx.length})`} value="xlsx" />
  <Tab label={`PPT (${fileTypes.ppt.length})`} value="ppt" />
  <Tab label={`MOM (${fileTypes.mom.length})`} value="mom" />
  <Tab label={`Other (${fileTypes.other.length})`} value="other" />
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
