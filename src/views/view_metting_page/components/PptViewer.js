import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

function PptViewer() {
  const [pptUrl, setPptUrl] = useState(null);

  useEffect(() => {
    fetchCurrentFile();
  }, []);

  const fetchCurrentFile = async () => {
    try {
      const response = await axios.get(`${Constants.API_PATH}/get-file_by_current_time`);
      if (response.status === 200) {
        const pptFilePath = response.data.file;
        const pptFileUrl = `${Constants.ROOT_URL}/storage/uploadedFiles/${pptFilePath}`;
        setPptUrl(pptFileUrl);
      } else {
        console.error("Error fetching the PowerPoint file.");
      }
    } catch (error) {
      console.error("Error fetching the PowerPoint file:", error);
    }
  };

  return (
    <div>
      <h3 style={{ textAlign: 'center', fontFamily: 'Segoe UI', color: '#0c54a0' }}>
        PowerPoint Viewer
      </h3>
      <br />
      {pptUrl ? (
        <iframe
          title="PowerPoint Presentation"
          src={`https://docs.google.com/gview?url=${encodeURIComponent(pptUrl)}&embedded=true`}
          style={{
            width: '100%',
            height: '600px',
            border: 'none',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        />
      ) : (
        <p style={{ textAlign: 'center', fontStyle: 'italic', marginTop: '2rem', color: '#777' }}>
          Loading PowerPoint...
        </p>
      )}
    </div>
  );
}

export default PptViewer;
