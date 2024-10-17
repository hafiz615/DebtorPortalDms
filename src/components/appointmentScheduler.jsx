import React, { useState } from "react";

const AppointmentScheduler = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const dates = ["7 Sun", "8 Mon", "9 Tue", "10 Wed", "11 Thu"];
  const times = [
    "11:00AM",
    "12:00AM",
    "01:00AM",
    "02:00AM",
    "03:00AM",
    "04:00AM",
    "05:00AM",
    "06:00AM",
  ];

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handleBookAppointment = () => {};

  return (
    <div className="appointment-card">
      <h3>Schedules</h3>
      <div className="date-selector">
        {dates.map((date) => (
          <div
            key={date}
            className={`date-item ${selectedDate === date ? "selected" : ""}`}
            onClick={() => handleDateClick(date)}
          >
            {date}
          </div>
        ))}
      </div>
      <h4>Visit Hour</h4>
      <div className="time-selector">
        {times.map((time) => (
          <div
            key={time}
            className={`time-item ${selectedTime === time ? "selected" : ""}`}
            onClick={() => handleTimeClick(time)}
          >
            {time}
          </div>
        ))}
      </div>
      <button className="book-btn" onClick={handleBookAppointment}>
        Book Appointment
      </button>
    </div>
  );
};

export default AppointmentScheduler;
