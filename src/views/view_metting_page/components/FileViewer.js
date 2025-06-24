// import React, { useState,useEffect } from 'react';
// import axios from 'axios';
// import * as Constants from '../../../constants/Constants';
// function PptViewer() {

//   const [pptUrl, setPptUrl] = useState(null);

//   useEffect(() => {
//     fetchCurrentFile();
//   }, []);

//   const fetchCurrentFile = async () => {
//     try {
//       const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time`);
//       if (response.status === 200) {
//         const pptFilePath = response.data.file;
//         const pptFileUrl = `${Constants.ROOT_URL}/storage/uploadedFiles/${pptFilePath}`;
//         setPptUrl(pptFileUrl);
//       } else {
//         console.error("Error fetching the PowerPoint file.");
//       }
//     } catch (error) {
//       console.error("Error fetching the PowerPoint file:", error);
//     }
//   };
  


//   return (
//     <div>
//       <h1>PowerPoint Presentation Viewer</h1>
//       <br/>
//       {pptUrl ? (
//         <iframe
//           title="PowerPoint Presentation"
//           src={`https://docs.google.com/gview?url=${encodeURIComponent(pptUrl)}&embedded=true`}
//           width="100%"
//           height="500px"
//         />
//       ) : (
//         <p>Loading...</p>
//       )}
//       {/* <iframe
//           title="PowerPoint Presentation"
//           src={`https://view.officeapps.live.com/op/view.aspx?src=http://3.108.66.9/storage/uploadedFiles/${bookings.file}`}
//           width="100%"
//           height="500px"
//         /> */}
//       {/* <iframe src={pptFile} title="PowerPoint Presentation" width="100%" height="500px" /> */}
//       {/* <DocViewer documents={pptFile} className="my-doc-viewer-style" /> */}

//       {/* The button is not needed anymore since we are loading the URL automatically */}
//       {/* <button onClick={loadURL}>Load doc/docx/pptx/ppsx...</button> */}
//       <br />
//       <div id="viewer-wrap" className="viewer-wrap"></div>
//     </div>
//   );
// }

// export default PptViewer;
// File: src/views/view_metting_page/components/FileViewer.js

import React, { useState } from 'react';
import { Tabs, Tab, Box, Typography } from '@mui/material';
import PdfViewer from './PdfViewers';
import DocViewer from './DocViewer';
import PptViewer from './PptViewer';
import ImageViewer from './ImageViewer';
import RemarkSection from './RemarkSection';

const FileViewer = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h5" align="center" sx={{ my: 2 }}>
        Meeting File Viewer
      </Typography>

      <Tabs value={value} onChange={handleChange} centered>
        <Tab label="PDF" />
        <Tab label="DOC/DOCX" />
        <Tab label="PPT/PPTX" />
        <Tab label="Image" />
        <Tab label="Remark" />
      </Tabs>

      <Box sx={{ p: 3 }}>
        {value === 0 && <PdfViewer />}
        {value === 1 && <DocViewer />}
        {value === 2 && <PptViewer />}
        {value === 3 && <ImageViewer />}
        {value === 4 && <RemarkSection />}
      </Box>
    </Box>
  );
};

export default FileViewer;
