import { useEffect, useState } from 'react'
import './BookingForm.css'
import TimeSlots from './TimeSlots'
import ConfirmationMessage from './ConfirmationMessage'

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    date: '',
    notes: ''
  })

  const [selectedTime, setSelectedTime] = useState('')
  const [bookedSlots, setBookedSlots] = useState([])
  const [successData, setSuccessData] = useState(null)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookings')) || []

    const slots = saved.map((item) => item.time)
    setBookedSlots(slots)
  }, [])

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (
      formData.name === '' ||
      formData.phone === '' ||
      formData.age === '' ||
      formData.date === '' ||
      selectedTime === ''
    ) {
      alert('Please fill all fields')
      return
    }

    const booking = {
      ...formData,
      time: selectedTime
    }

    const oldBookings = JSON.parse(localStorage.getItem('bookings')) || []

    oldBookings.push(booking)

    localStorage.setItem('bookings', JSON.stringify(oldBookings))

    setBookedSlots([...bookedSlots, selectedTime])

    setSuccessData(booking)

    setFormData({
      name: '',
      phone: '',
      age: '',
      date: '',
      notes: ''
    })

    setSelectedTime('')

    alert('Booking Saved')
  }

  return (
    <div className="booking-form">
      <h2>Book a Preschool Tour</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Parent Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Mobile Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <select
          name="age"
          value={formData.age}
          onChange={handleChange}
        >
          <option value="">Select Child Age</option>
          <option>2 Years</option>
          <option>3 Years</option>
          <option>4 Years</option>
          <option>5 Years</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <TimeSlots
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
          bookedSlots={bookedSlots}
        />

        <textarea
          placeholder="Additional Notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="submit-btn">
          Submit Booking
        </button>
      </form>

      {successData && <ConfirmationMessage data={successData} />}
    </div>
  )
}

export default BookingForm
