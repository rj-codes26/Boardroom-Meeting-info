import React, { useState,useEffect } from 'react';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';
function PptViewer() {

  // const [bookings, setBookings] = useState([]);
  const [pptUrl, setPptUrl] = useState(null);

  // const filePath = bookings.file;
  
  // const pptFile = `http://3.108.66.9/storage/uploadedFiles/`+filePath; 
  // console.log("file",`http://3.108.66.9/storage/uploadedFiles/`+filePath)
  // Replace with the URL of your PowerPoint presentation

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
  
  // const getFileNameFromPath = (filePath) => {
  //   // Replace 'your_server_url' with the actual URL of the server where the files are stored.
  //   return `http://3.108.66.9/storage/uploadedFiles/${filePath}`;
  // };


  // useEffect(() => {
    // Function to load the PowerPoint presentation from the URL
    // function loadURL() {
    //    var uri = "pptFile";
    //   var frameHTML = '<iframe src="https://docs.google.com/gview?url=' + escape(uri) + '&embedded=true" class="viewer" frameborder="0"></iframe>';
    //   document.getElementById('viewer-wrap').innerHTML = frameHTML;
    // }

    // Call the loadURL function immediately when the component mounts
  //   loadURL();
  // }, []);

  return (
    <div>
      <h1>PowerPoint Presentation Viewer</h1>
      <br/>
      {pptUrl ? (
        <iframe
          title="PowerPoint Presentation"
          src={`https://docs.google.com/gview?url=${encodeURIComponent(pptUrl)}&embedded=true`}
          width="100%"
          height="500px"
        />
      ) : (
        <p>Loading...</p>
      )}
      {/* <iframe
          title="PowerPoint Presentation"
          src={`https://view.officeapps.live.com/op/view.aspx?src=http://3.108.66.9/storage/uploadedFiles/${bookings.file}`}
          width="100%"
          height="500px"
        /> */}
      {/* <iframe src={pptFile} title="PowerPoint Presentation" width="100%" height="500px" /> */}
      {/* <DocViewer documents={pptFile} className="my-doc-viewer-style" /> */}

      {/* The button is not needed anymore since we are loading the URL automatically */}
      {/* <button onClick={loadURL}>Load doc/docx/pptx/ppsx...</button> */}
      <br />
      <div id="viewer-wrap" className="viewer-wrap"></div>
    </div>
  );
}

export default PptViewer;
