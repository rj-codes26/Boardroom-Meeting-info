import React, { useEffect, useState } from 'react';
import DashboardCard from '../../../components/shared/DashboardCard';
import {
  Typography,
  CircularProgress,
  Modal,
  Box,
  Button,
  Paper,
  GlobalStyles // ✅ Import GlobalStyles from MUI
} from '@mui/material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import 'jspdf-autotable';
import * as Constants from '../../../constants/Constants';

const SalesOverview = () => {
  const [loading, setLoading] = useState(true);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch(`${Constants.API_PATH}/bookings`);
        const data = await response.json();
        setFilteredMeetings(data);
      } catch (error) {
        console.error('Error fetching meetings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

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

  return (
    <DashboardCard title="">
      {/* Global style to override today's cell color */}
      <GlobalStyles styles={{
        '.fc .fc-day-today': {
          backgroundColor: '#0c54a0', 
          color: '#141414', 
        }
      }} />

      <Paper
        elevation={3}
        sx={{
          padding: 3,
          margin: '20px',
          maxWidth: '1500px',
          borderRadius: '16px',
          backgroundColor: '#e3f2fd',
          border: '8px solid #0c54a0',
          textAlign: 'center',
          height: '650px'
        }}
      >
        {/* <Typography
          variant="h3"
          gutterBottom
          sx={{ color: '#0c54a0', fontWeight: 'bold' }}
        >
          WELCOME
        </Typography> */}

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        ) : (
          <Box mt={3}>
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={eventList}
              height="auto"
              eventClick={handleEventClick}
              contentHeight="auto"
              dayMaxEventRows={3}
              headerToolbar={{
                left: '',
                center: 'title',
                right: 'prev,next today'
              }}
              eventDisplay="block"
            />
          </Box>
        )}
      </Paper>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box
          sx={{
            backgroundColor: 'black',
            p: 4,
            maxWidth: 500,
            mx: 'auto',
            mt: 10,
            borderRadius: 9,
            boxShadow: 100
          }}
        >
          <Typography variant="h6" gutterBottom color="primary">
            Meeting Details
          </Typography>
          {selectedEvent && (
            <>
              <Typography mb={1}><strong>Title:</strong> {selectedEvent.title}</Typography>
              <Typography mb={1}><strong>Date:</strong> {selectedEvent.startStr}</Typography>
              <Typography mb={1}><strong>Host:</strong> {selectedEvent.extendedProps.host}</Typography>
              <Typography mb={2}><strong>Priority:</strong> {selectedEvent.extendedProps.priority}</Typography>
              <Button variant="contained" fullWidth onClick={() => setOpenModal(false)}>
                Close
              </Button>
            </>
          )}
        </Box>
      </Modal>
    </DashboardCard>
  );
};

export default SalesOverview;
