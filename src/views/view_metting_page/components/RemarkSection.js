import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import axios from 'axios';
import * as Constants from '../../../constants/Constants';

const RemarkSection = () => {
  const [remark, setRemark] = useState('');
  const [message, setMessage] = useState('');

  const submitRemark = async () => {
    try {
      const response = await axios.post(`${Constants.API_PATH}/store-remark`, {
        booking_id: 341, // or dynamic
        remark,
      });
      setMessage("Remark saved successfully.");
      setRemark(response);
    } catch (error) {
      console.error("Failed to save remark", error);
      setMessage("Failed to save remark.");
    }
  };

  return (
    <div>
      <TextField
        label="Your Remark"
        fullWidth
        multiline
        rows={4}
        value={remark}
        onChange={(e) => setRemark(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={submitRemark}>
        Submit Remark
      </Button>
      <p>{message}</p>
    </div>
  );
};

export default RemarkSection;
