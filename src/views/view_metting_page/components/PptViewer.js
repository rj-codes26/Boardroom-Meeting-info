import React, { useEffect } from 'react';

function PptViewer() {
  const pptFile = 'http://3.108.66.9/storage/uploadedFiles/0436c98b-7d3f-42c9-97f4-037c3089a430.ppt'; // Replace with the URL of your PowerPoint presentation

  useEffect(() => {
    // Function to load the PowerPoint presentation from the URL
    function loadURL() {
      var uri = pptFile;
      var frameHTML = '<iframe src="https://docs.google.com/gview?url=' + escape(uri) + '&embedded=true" class="viewer" frameborder="0"></iframe>';
      document.getElementById('viewer-wrap').innerHTML = frameHTML;
    }

    // Call the loadURL function immediately when the component mounts
    loadURL();
  }, []);

  return (
    <div>
      <h1>PowerPoint Presentation Viewer</h1>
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
