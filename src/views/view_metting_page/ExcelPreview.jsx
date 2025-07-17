// import React, { useState, useEffect } from 'react';
// import {
//   Box, Typography, CircularProgress, Table, TableBody, TableCell, TableHead, TableRow,
// } from '@mui/material';
// import * as XLSX from 'xlsx';
// import axios from 'axios';

// const ExcelPreview = ({ fileUrl }) => {
//   const [sheetData, setSheetData] = useState([]);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//   const loadExcel = async () => {
//   try {
//     console.log('Fetching Excel from:', fileUrl); // 🧪 Add this line
//     const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
//     const workbook = XLSX.read(response.data, { type: 'array' });
//     const firstSheetName = workbook.SheetNames[0];
//     const sheet = workbook.Sheets[firstSheetName];
//     const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
//     setSheetData(data);
//     setError('');
//   } catch (err) {
//     console.error('EXCEL FETCH ERROR 🔥', err); // 🧪 Add this
//     setError('❌ Cannot preview Excel. Click to download.');
//   } finally {
//     setLoading(false);
//   }
// };

//     loadExcel();
//   }, [fileUrl]);

//   if (loading) return <CircularProgress sx={{ mt: 2 }} />;

//   if (error) {
//     return (
//       <Typography color="error" sx={{ mt: 2 }}>
//         {error} <a href={fileUrl} target="_blank" rel="noreferrer">Download Excel</a>
//       </Typography>
//     );
//   }

//   return (
//     <Box sx={{ overflowX: 'auto', maxHeight: 400 }}>
//       <Table size="small">
//         <TableHead>
//           <TableRow>
//             {sheetData[0]?.map((_, i) => (
//               <TableCell key={i} sx={{ fontWeight: 'bold' }}>{`Col ${i + 1}`}</TableCell>
//             ))}
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {sheetData.slice(1).map((row, rowIndex) => (
//             <TableRow key={rowIndex}>
//               {row.map((cell, colIndex) => (
//                 <TableCell key={colIndex}>{cell}</TableCell>
//               ))}
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </Box>
//   );
// };

// export default ExcelPreview;


import React, { useEffect, useState } from 'react';
import {
  Box, Typography, CircularProgress, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Paper, Button
} from '@mui/material';
import * as XLSX from 'xlsx';
import axios from 'axios';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const ExcelPreview = ({ fileUrl }) => {
  const [sheetData, setSheetData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    const loadExcel = async () => {
      try {
        const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
        const workbook = XLSX.read(response.data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        setHeaders(data[0]);
        setSheetData(data.slice(1));
      } catch (err) {
        console.error(err);
        setError('❌ Cannot preview Excel. Click to download.');
      } finally {
        setLoading(false);
      }
    };
    loadExcel();
  }, [fileUrl]);

  const handleExport = () => {
    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...sheetData]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, 'exported_data.xlsx');
  };

  if (loading) return <CircularProgress sx={{ mt: 2 }} />;
  if (error) {
    return (
      <Typography color="error" sx={{ mt: 2 }}>
        {error} <a href={fileUrl} target="_blank" rel="noreferrer">Download Excel</a>
      </Typography>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'end', mb: 1 }}>
        <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExport}>
          Export
        </Button>
      </Box>
      <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {headers.map((header, idx) => (
                <TableCell
                  key={idx}
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: '#1976d2',
                    color: 'white',
                    position: idx === 0 ? 'sticky' : 'static',
                    left: idx === 0 ? 0 : undefined,
                    zIndex: idx === 0 ? 999 : undefined,
                  }}
                >
                  {header || `Column ${idx + 1}`}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sheetData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, rIndex) => (
                <TableRow key={rIndex}>
                  {headers.map((_, cIndex) => (
                    <TableCell
                      key={cIndex}
                      sx={{
                        position: cIndex === 0 ? 'sticky' : 'static',
                        left: cIndex === 0 ? 0 : undefined,
                        backgroundColor: '#fff',
                        zIndex: cIndex === 0 ? 998 : undefined,
                      }}
                    >
                      {row[cIndex]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={sheetData.length}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Box>
  );
};

export default ExcelPreview;
