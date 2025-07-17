import React, {  } from 'react';
// import { Document, Page } from 'react-pdf';
import PDFViewer from 'pdf-viewer-reactjs'
import * as Constants from '../../../constants/Constants';

const PPTViewer = () => {
  // const [numPages, setNumPages] = useState(null);
  // const [pageNumber, setPageNumber] = useState(1);

  // const onDocumentLoad = ({ numPages }) => {
  //   setNumPages(numPages);
  // };

  // const changePage = (offset) => {
  //   setPageNumber((prevPageNumber) => prevPageNumber + offset);
  // };

  // const previousPage = () => {
  //   changePage(-1);
  // };

  // const nextPage = () => {
  //   changePage(1);
  // };

  return (
    <div>
     <PDFViewer
            document={{
                url: Constants.ROOT_URL+'/storage/uploadedFiles/5b60a177-8d17-4c87-b9e7-c5ecc599b4c6.pdf',
            }}
        />
      {/* <Document
        file="http://35.154.18.182/storage/uploadedFiles/5b60a177-8d17-4c87-b9e7-c5ecc599b4c6.pdf" // Replace with the path to your PPT file
        onLoadSuccess={onDocumentLoad}
      >
        <Page pageNumber={pageNumber} />
      </Document> */}
      {/* <p>Page {pageNumber} of {numPages}</p> */}
      {/* <button onClick={previousPage} disabled={pageNumber <= 1}>Previous</button>
      <button onClick={nextPage} disabled={pageNumber >= numPages}>Next</button> */}
    </div>
  );
};

export default PPTViewer;
