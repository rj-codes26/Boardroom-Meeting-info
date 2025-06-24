import React, { useEffect, useState } from 'react';
import DashboardCard from '../../../components/shared/DashboardCard';
import { Typography, Select, MenuItem, FormControl, InputLabel, CircularProgress, Modal, Box, Button, TextField } from '@mui/material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as Constants from '../../../constants/Constants';

const SalesOverview = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({ topic: '', date: '', start_time: '', end_time: '', host_name: '' });

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch(`${Constants.API_PATH}/bookings`); // replace with your API URL
        const data = await response.json();
        setMeetings(data);
        setFilteredMeetings(data);
      } catch (error) {
        console.error('Error fetching meetings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

  useEffect(() => {
    if (!month && !year) {
      setFilteredMeetings(meetings);
      return;
    }
    const filtered = meetings.filter(m => {
      const date = new Date(m.date);
      return (
        (!month || date.getMonth() + 1 === parseInt(month)) &&
        (!year || date.getFullYear() === parseInt(year))
      );
    });
    setFilteredMeetings(filtered);
  }, [month, year, meetings]);

  const eventList = filteredMeetings.map(meeting => ({
    title: `${meeting.topic} (${meeting.start_time} - ${meeting.end_time})`,
    start: meeting.date,
    extendedProps: {
      host: meeting.host_name,
      priority: meeting.priority
    }
  }));

  const handleEventClick = (info) => {
    setSelectedEvent(info.event);
    setOpenModal(true);
  };

  const handleNewMeeting = () => {
    setMeetings([...meetings, newMeeting]);
    setNewMeeting({ topic: '', date: '', start_time: '', end_time: '', host_name: '' });
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    const rows = filteredMeetings.map(m => [m.date, m.topic, m.start_time, m.end_time, m.host_name]);
    doc.autoTable({ head: [['Date', 'Topic', 'Start Time', 'End Time', 'Host']], body: rows });
    doc.save('meetings.pdf');
  };

  return (
    <DashboardCard title="">
      <Typography variant="h3" mb={3} style={{ textAlign: "center", color: "#0c54a0", lineHeight: "50px" }}>
        Welcome To the Jaipuria Board Room Booking System
      </Typography>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', justifyContent: 'center' }}>
        <FormControl>
          <InputLabel>Month</InputLabel>
          <Select value={month} onChange={(e) => setMonth(e.target.value)} label="Month">
            <MenuItem value="">All</MenuItem>
            {[...Array(12)].map((_, i) => (
              <MenuItem key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString('default', { month: 'long' })}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <InputLabel>Year</InputLabel>
          <Select value={year} onChange={(e) => setYear(e.target.value)} label="Year">
            <MenuItem value="">All</MenuItem>
            {[2024, 2025, 2026].map((yr) => (
              <MenuItem key={yr} value={yr}>{yr}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button variant="contained" color="primary" onClick={exportToPDF}>Export to PDF</Button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
        <TextField label="Topic" value={newMeeting.topic} onChange={(e) => setNewMeeting({ ...newMeeting, topic: e.target.value })} />
        <TextField label="Date" type="date" InputLabelProps={{ shrink: true }} value={newMeeting.date} onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })} />
        <TextField label="Start Time" type="time" InputLabelProps={{ shrink: true }} value={newMeeting.start_time} onChange={(e) => setNewMeeting({ ...newMeeting, start_time: e.target.value })} />
        <TextField label="End Time" type="time" InputLabelProps={{ shrink: true }} value={newMeeting.end_time} onChange={(e) => setNewMeeting({ ...newMeeting, end_time: e.target.value })} />
        <TextField label="Host Name" value={newMeeting.host_name} onChange={(e) => setNewMeeting({ ...newMeeting, host_name: e.target.value })} />
        <Button variant="outlined" onClick={handleNewMeeting}>Add Meeting</Button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center' }}><CircularProgress /></div>
      ) : (
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={eventList}
          height="auto"
          eventClick={handleEventClick}
        />
      )}

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box sx={{ backgroundColor: 'white', p: 4, maxWidth: 500, mx: 'auto', mt: 10, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>Meeting Details</Typography>
          {selectedEvent && (
            <>
              <Typography><strong>Title:</strong> {selectedEvent.title}</Typography>
              <Typography><strong>Date:</strong> {selectedEvent.startStr}</Typography>
              <Typography><strong>Host:</strong> {selectedEvent.extendedProps.host}</Typography>
              <Typography><strong>Priority:</strong> {selectedEvent.extendedProps.priority}</Typography>
              <Button sx={{ mt: 2 }} variant="contained" onClick={() => setOpenModal(false)}>Close</Button>
            </>
          )}
        </Box>
      </Modal>
    </DashboardCard>
  );
};

export default SalesOverview;