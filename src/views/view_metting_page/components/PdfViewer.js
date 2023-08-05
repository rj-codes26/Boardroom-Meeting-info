import React, { useState } from "react";
import { Button } from "@material-ui/core";
import { pdfjs, Document, Page } from "react-pdf";
import { workerSrc } from "../../../constants/constant";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

type Props = {
  file: string;
};

const PdfViewer: React.FC<Props> = (props) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(0);

  const onDocumentLoadSuccess = async (numPages: number) => {
    const pdf = await pdfjs.getDocument(props.file).promise;
    setNumPages(pdf.numPages);
    setPageNumber(1);
  };

  const changePage = (offset: number) => {
    setPageNumber((prevPageNumber) => prevPageNumber + offset);
  };

  const previousPage = () => {
    changePage(-1);
  };

  const nextPage = () => {
    changePage(1);
  };

  return (
    <React.Fragment>
      <div>
        <p>PDFをスライド表示</p>
        <p>ボタンを押すとページが切り替わる</p>
        <p>
          Page: {pageNumber || (numPages ? 0 : "--")} / {numPages || "--"}
        </p>
        <Button
          className="button"
          variant="contained"
          disabled={pageNumber <= 1}
          onClick={previousPage}
        >
          Previous
        </Button>
        <Button
          className="button"
          variant="contained"
          disabled={pageNumber >= numPages}
          onClick={nextPage}
        >
          Next
        </Button>
        <Document
          file={props.file}
          onLoadSuccess={(p: number) => onDocumentLoadSuccess(p)}
        >
          <Page pageNumber={pageNumber} scale={0.8} />
        </Document>
      </div>
    </React.Fragment>
  );
};

export default PdfViewer;
