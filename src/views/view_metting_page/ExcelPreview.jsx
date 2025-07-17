import React, { useState, useEffect } from 'react';
import {
  Box, Typography, CircularProgress, Table, TableBody, TableCell, TableHead, TableRow,
} from '@mui/material';
import * as XLSX from 'xlsx';
import axios from 'axios';

const ExcelPreview = ({ fileUrl }) => {
  const [sheetData, setSheetData] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const loadExcel = async () => {
  try {
    console.log('Fetching Excel from:', fileUrl); // 🧪 Add this line
    const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
    const workbook = XLSX.read(response.data, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[firstSheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
    setSheetData(data);
    setError('');
  } catch (err) {
    console.error('EXCEL FETCH ERROR 🔥', err); // 🧪 Add this
    setError('❌ Cannot preview Excel. Click to download.');
  } finally {
    setLoading(false);
  }
};

    loadExcel();
  }, [fileUrl]);

  if (loading) return <CircularProgress sx={{ mt: 2 }} />;

  if (error) {
    return (
      <Typography color="error" sx={{ mt: 2 }}>
        {error} <a href={fileUrl} target="_blank" rel="noreferrer">Download Excel</a>
      </Typography>
    );
  }

  return (
    <Box sx={{ overflowX: 'auto', maxHeight: 400 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {sheetData[0]?.map((_, i) => (
              <TableCell key={i} sx={{ fontWeight: 'bold' }}>{`Col ${i + 1}`}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {sheetData.slice(1).map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.map((cell, colIndex) => (
                <TableCell key={colIndex}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default ExcelPreview;
