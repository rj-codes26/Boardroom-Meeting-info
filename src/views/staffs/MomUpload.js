import React, { useState } from 'react';
import axios from 'axios';

const MomUpload = ({ bookingId }) => {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload a file");

    const formData = new FormData();
    formData.append('mom_file', file);
    formData.append('booking_id', bookingId);

    try {
      await axios.post('/api/upload-mom', formData);
      alert('MoM uploaded successfully!');
    } catch (err) {
      alert('Upload failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files[0])} />
      <button type="submit">Upload MoM</button>
    </form>
  );
};

export default MomUpload;
