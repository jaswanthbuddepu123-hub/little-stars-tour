import './TimeSlots.css'

function TimeSlots({ selectedTime, setSelectedTime, bookedSlots }) {
  const slots = [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '2:00 PM',
    '3:00 PM'
  ]

  return (
    <div className="slot-box">
      <h3>Select Time Slot</h3>

      <div className="slots">
        {slots.map((slot) => {
          const booked = bookedSlots.includes(slot)

          return (
            <button
              key={slot}
              disabled={booked}
              className={selectedTime === slot ? 'active-slot' : ''}
              onClick={() => setSelectedTime(slot)}
            >
              {booked ? 'Booked' : slot}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TimeSlots
