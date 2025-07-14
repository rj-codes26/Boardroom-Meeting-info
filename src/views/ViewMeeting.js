import React, { useEffect, useState } from 'react';
import DashboardCard from '../components/shared/DashboardCard';
import {
  Typography,
  CircularProgress,
  Modal,
  Box,
  Button,
  Container,
  GlobalStyles,
} from '@mui/material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import * as Constants from '../constants/Constants';

const SalesOverview = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await fetch(`${Constants.API_PATH}/bookings`);
        const data = await response.json();
        console.log('Meetings:', data); // Debug log
        setMeetings(data || []);
      } catch (error) {
        console.error('Error fetching meetings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

  const eventList = meetings.map((meeting) => ({
    title: `${meeting.topic || 'Untitled'} (${meeting.start_time || ''} - ${meeting.end_time || ''})`,
    start: meeting.date, // Make sure it's like "2025-07-14" or valid ISO string
    extendedProps: {
      host: meeting.host_name || 'N/A',
      priority: meeting.priority || 'Low',
    },
  }));

  const handleEventClick = (info) => {
    setSelectedEvent(info.event);
    setOpenModal(true);
  };

  return (
    <DashboardCard title="">
      <Container
        maxWidth="lg"
        style={{
          padding: '30px',
          backgroundColor: '#f4f8ff',
          borderRadius: '16px',
          boxShadow: '0 0 20px rgba(255, 0, 0, 0.05)',
          border: '10px solid #0c54a0',
          marginTop: '20px',
          height: '600px',
          width: '1000px',
        }}
      >
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          style={{ color: '#0c54a0', fontWeight: 'bold' }}
        >
          MEETING CALENDAR
        </Typography>

        <GlobalStyles
          styles={{
            '.fc-toolbar-title': {
              marginTop: '12px',
              marginBottom: '12px',
              paddingRight: '150px',
              fontSize: '1.5rem',
              color: '#333',
            },
          }}
        />

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <CircularProgress />
          </div>
        ) : (
          <div style={{ width: '100%', height: '100%' }}>
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={eventList}
              contentHeight={360}
              aspectRatio={2.2}
              eventClick={handleEventClick}
              eventContent={(arg) => (
                <div
                  style={{
                    backgroundColor: '#0c54a0',
                    color: '#fff',
                    borderRadius: '4px',
                    padding: '1px 4px',
                    fontSize: '12px',
                  }}
                >
                  {arg.event.title}
                </div>
              )}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: '',
              }}
            />
          </div>
        )}

        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <Box
            sx={{
              backgroundColor: '#ffffff',
              p: 4,
              maxWidth: 500,
              mx: 'auto',
              mt: 10,
              borderRadius: 3,
              boxShadow: '0px 10px 20px rgba(0,0,0,0.1)',
            }}
          >
            <Typography
              variant="h6"
              gutterBottom
              style={{ color: '#0c54a0', fontWeight: '600' }}
            >
              Meeting Details
            </Typography>
            {selectedEvent && (
              <>
                <Typography>
                  <strong>Title:</strong> {selectedEvent.title}
                </Typography>
                <Typography>
                  <strong>Date:</strong> {selectedEvent.startStr}
                </Typography>
                <Typography>
                  <strong>Host:</strong> {selectedEvent.extendedProps.host}
                </Typography>
                <Typography>
                  <strong>Priority:</strong> {selectedEvent.extendedProps.priority}
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    mt: 2,
                    backgroundColor: '#0c54a0',
                    '&:hover': { backgroundColor: '#083a6b' },
                    textTransform: 'none',
                    borderRadius: 2,
                  }}
                  onClick={() => setOpenModal(false)}
                >
                  Close
                </Button>
              </>
            )}
          </Box>
        </Modal>
      </Container>
    </DashboardCard>
  );
};

export default SalesOverview;
