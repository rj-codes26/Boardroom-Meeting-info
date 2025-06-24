import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const DocViewer = () => {
  const [docUrl, setDocUrl] = useState(null);

  useEffect(() => {
    axios.get(`${Constants.API_PATH}/get-file_by_current_time`).then(res => {
      const file = res.data.file;
      if (file.endsWith('.doc') || file.endsWith('.docx')) {
        const url = `${Constants.ROOT_URL}/storage/uploadedFiles/${file}`;
        setDocUrl(url);
      }
    });
  }, []);

  return (
    <div>
      <h2>Word Document Viewer</h2>
      {docUrl ? (
        <iframe
          title="Doc Viewer"
          src={`https://docs.google.com/gview?url=${encodeURIComponent(docUrl)}&embedded=true`}
          width="100%"
          height="600px"
        />
      ) : <p>Loading or no DOCX file found.</p>}
    </div>
  );
};

export default DocViewer;