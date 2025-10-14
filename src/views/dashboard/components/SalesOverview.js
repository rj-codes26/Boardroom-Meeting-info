import React, { useEffect, useState } from 'react';
import DashboardCard from '../../../components/shared/DashboardCard';
import {
  Typography,
  CircularProgress,
  Modal,
  Box,
  Button,
  Paper,
  GlobalStyles,
  useMediaQuery,
  useTheme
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

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // <600px
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md')); // 600-900px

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

  const calendarHeight = isMobile ? 'auto' : isTablet ? 'auto' : 'auto';

  return (
    <DashboardCard title="">
      {/* Global styles for calendar customization */}
      <GlobalStyles styles={{
        '.fc .fc-day-today': {
          backgroundColor: '#e3f2fd',
          color: '#0c54a0',
          border: '3px solid #0c54a0',
          fontWeight: 'bold',
          transition: 'all 0.3s ease-in-out'
        },
        '.fc .fc-daygrid-day': {
          backgroundColor: '#ffffff',
        },
        '.fc .fc-daygrid-day-frame': {
          border: '0px solid #000000',
          borderRadius: '6px',
          transition: 'all 0.3s ease-in-out'
        },        
        '.fc .fc-daygrid-day-frame:hover': {
          backgroundColor: '#f1f9ff',
          boxShadow: 'inset 0 0 5px rgba(0,0,0,0.1)'
        },
        '.fc-event': {
          background: 'linear-gradient(to right, #0c54a0, #1976d2)',
          border: 'none',
          borderRadius: '6px',
          fontSize: '0.8rem',
          padding: '4px 8px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
          transition: 'transform 0.2s ease-in-out',
          cursor: 'pointer'
},
// '.fc-event:hover': {
//   transform: 'scale(1.03)',
// }

        '.fc-event-title': {
          color: '#ffffff',
          fontWeight: 500
        },
        '.fc .fc-toolbar-title': {
          marginLeft: isMobile ? '0px' : '150px',
          fontSize: isMobile ? '1.2rem' : isTablet ? '1.5rem' : '2rem'
        }
      }} />

      <Paper
        elevation={6}
        sx={{
          padding: isMobile ? 1.5 : 3,
          margin: '15px auto',
          maxWidth: '1500px',
          borderRadius: '20px',
          backgroundColor: '#eaf1f8',
          border: '6px solid #0c54a0',
          textAlign: 'center',
          height: isMobile ? 'auto' : '700px',
          boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
          overflow: 'auto'
        }}
      >
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        ) : (
          <Box mt={isMobile ? 2 : 3}>
            <Typography
              variant={isMobile ? "h5" : isTablet ? "h4" : "h2"}
              fontWeight="bold"
              color="#0c54a0"
              mb={2}
            >
              Welcome to JIM
            </Typography>
          <FullCalendar
  plugins={[dayGridPlugin, interactionPlugin]}
  initialView="dayGridMonth"
  events={eventList}
  height={calendarHeight || 'auto'}     // ✅ Ensures it never breaks if undefined
  contentHeight="auto"
  dayMaxEventRows={3}
  eventDisplay="block"
  eventClick={handleEventClick}
  headerToolbar={{
    left: 'prev,next today',            // ✅ Moved prev/next to left (for visibility)
    center: 'title',
    right: ''                           // ✅ Right kept empty for cleaner look
  }}
  buttonText={{
    today: 'Today',
    prev: '←',
    next: '→'
  }}
/>

          </Box>
        )}
      </Paper>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box
          sx={{
            backgroundColor: '#ffffff',
            p: 4,
            maxWidth: 500,
            mx: 'auto',
            mt: 10,
            borderRadius: '16px',
            boxShadow: 24,
            textAlign: 'left'
          }}
        >
          <Typography variant="h5" gutterBottom color="#0c54a0" fontWeight="bold">
            Meeting Details
          </Typography>
          {selectedEvent && (
            <>
              <Typography mb={1}><strong>Title:</strong> {selectedEvent.title}</Typography>
              <Typography mb={1}><strong>Date:</strong> {selectedEvent.startStr}</Typography>
              <Typography mb={1}><strong>Host:</strong> {selectedEvent.extendedProps.host}</Typography>
              <Typography mb={2}><strong>Priority:</strong> {selectedEvent.extendedProps.priority}</Typography>
              <Button variant="contained" fullWidth onClick={() => setOpenModal(false)} sx={{ mt: 2 }}>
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
