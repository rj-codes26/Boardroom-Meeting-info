import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const PptViewers = () => {
  const [url, setUrl] = useState('');

  useEffect(() => {
    axios.get(`${Constants.API_PATH}/get-file_by_current_time`)
      .then(res => {
        const fileUrl = `${Constants.ROOT_URL}/storage/uploadedFiles/${res.data.file}`;
        setUrl(`https://docs.google.com/gview?url=${fileUrl}&embedded=true`);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <h3>PowerPoint Viewer</h3>
      {url ? (
        <iframe title="PPT View" src={url} width="100%" height="600px" />
      ) : (
        <p>Loading PPT...</p>
      )}
    </>
  );
};

export default PptViewers;
