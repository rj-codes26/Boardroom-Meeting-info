import React, { useRef } from "react";

const MomUploadButton = ({ bookingId, onUpload }) => {
  const inputRef = useRef(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-outline-primary btn-sm upload-btn"
        onClick={() => inputRef.current && inputRef.current.click()}
      >
        Upload
      </button>
      <input
        type="file"
        ref={inputRef}
        style={{ display: "none" }}
        accept=".pdf,.doc,.docx"
        onChange={(e) => onUpload(e, bookingId)}
      />
    </>
  );
};

export default MomUploadButton;
