import React from 'react';

const PptPreview = ({ pptUrl }) => {
  if (!pptUrl) {
    return <p style={{ color: 'red' }}>❌ PPT URL not provided</p>;
  }

  // URL must be publicly accessible and properly encoded
  const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(pptUrl)}`;

  return (
    <iframe
      src={viewerUrl}
      width="100%"
      height="600px"
      frameBorder="0"
      title="PPTX Preview"
      style={{ border: '1px solid #ccc' }}
      allowFullScreen
    />
  );
};

export default PptPreview;
