import React, { useState } from 'react';
import { Tabs, Tab, Box, Typography } from '@mui/material';
import PdfViewer from './PdfViewers';
import DocViewer from './DocViewer';
import PptViewer from './PptViewer';
import ImageViewer from './ImageViewer';
// import RemarkSection from './RemarkSection';
import MomViewer from './RemarkSection';

const FileViewer = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '1000px',
        margin: 'auto',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        padding: '2rem',
        fontFamily: 'Segoe UI'
      }}
    >
      <Typography
        variant="h2"
        align="center"
        sx={{ mb: 2, color: '#333', fontWeight: 600 }}
      >
        Meeting File Viewer
      </Typography>

      <Tabs
        value={value}
        onChange={handleChange}
        centered
        sx={{
          mb: 2,
          backgroundColor: '#E6EFF4',
          borderRadius: '10px',
          boxShadow: 'inset 2px 2px 0 #000'
        }}
        TabIndicatorProps={{
          style: { backgroundColor: '#1976d2' }
        }}
      >
        <Tab label="PDF" sx={{ fontWeight: 600, color: '#000' }} />
        <Tab label="DOC/DOCX" sx={{ fontWeight: 600, color: '#000' }} />
        <Tab label="PPT/PPTX" sx={{ fontWeight: 600, color: '#000' }} />
        <Tab label="Image" sx={{ fontWeight: 600, color: '#000' }} />
        <Tab label="Last Minute Of Metting(Mom)" sx={{ fontWeight: 600, color: '#000' }} />
      </Tabs>

      <Box sx={{ p: 2 }}>
        {value === 0 && <PdfViewer />}
        {value === 1 && <DocViewer />}
        {value === 2 && <PptViewer />}
        {value === 3 && <ImageViewer />}
        {value === 3 && <MomViewer />}
        {/* {value === 4 && <RemarkSection />} */}
      </Box>
    </Box>
  );
};

export default FileViewer;
