import React, { useEffect, useState } from 'react';
import DashboardCard from '../components/shared/DashboardCard';
import {
  Typography,
  CircularProgress,
  Modal,
  Box,
  Button,
  Container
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
        setMeetings(data);
      } catch (error) {
        console.error('Error fetching meetings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, []);

  const eventList = meetings.map((meeting) => ({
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
      <Container maxWidth="lg" style={{ padding: '24px 0' }}>
        {/* <Typography
          variant="h3"
          mb={3}
          style={{ textAlign: 'center', color: '#0c54a0', lineHeight: '50px' }}
        >
          Welcome To the Jaipuria Board Room Booking System
        </Typography> */}

        {loading ? (
          <div style={{ textAlign: 'center' }}>
            <CircularProgress />
          </div>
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
          <Box
            sx={{
              backgroundColor: 'white',
              p: 4,
              maxWidth: 500,
              mx: 'auto',
              mt: 10,
              borderRadius: 2
            }}
          >
            <Typography variant="h6" gutterBottom>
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
                  <strong>Priority:</strong>{' '}
                  {selectedEvent.extendedProps.priority}
                </Typography>
                <Button
                  sx={{ mt: 2 }}
                  variant="contained"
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
