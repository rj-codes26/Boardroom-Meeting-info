import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const ImageViewer = () => {
  const [imgUrl, setImgUrl] = useState(null);

  useEffect(() => {
    axios.get(`${Constants.API_PATH}/get-file_by_current_time`).then(res => {
      const file = res.data.file;
      if (file.match(/\.(jpeg|jpg|png|gif)$/)) {
        const url = `${Constants.ROOT_URL}/storage/uploadedFiles/${file}`;
        setImgUrl(url);
      }
    });
  }, []);

  return (
    <div>
      <h2>Image Viewer</h2>
      {imgUrl ? <img src={imgUrl} alt="Uploaded File" style={{ maxWidth: '100%' }} /> : <p>Loading image...</p>}
    </div>
  );
};

export default ImageViewer;
