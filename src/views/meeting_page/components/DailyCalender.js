import React from 'react';
import { format, startOfDay, addDays } from 'date-fns';
import './DailyCalendar.css'; // Optional: You can style this component with CSS if needed.
import DashboardCard from '../../../components/shared/DashboardCard';
const DailyCalendar = () => {
  const currentDate = new Date();
  const dayStart = startOfDay(currentDate);
  const days = Array.from({ length: 31 }, (_, i) => addDays(dayStart, i));
  
  return (
    <DashboardCard >
    <div className="daily-calendar">
      <h2>Today's Date: {format(currentDate, 'MMMM do, yyyy')}</h2>
      <br/>
      <div className="calendar">
        {days.map((day, index) => (
          <div key={index} className="calendar-day">
            <div>{format(day, 'E')}</div>
            <div>{format(day, 'do')}</div>
          </div>
        ))}
      </div>
    </div>
    </DashboardCard>
  );
};

export default DailyCalendar;
