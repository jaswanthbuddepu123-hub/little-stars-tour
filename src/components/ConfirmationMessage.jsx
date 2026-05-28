import './ConfirmationMessage.css'

function ConfirmationMessage({ data }) {
  return (
    <div className="confirm-card">
      <h2>Tour Booked Successfully</h2>

      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Phone:</strong> {data.phone}</p>
      <p><strong>Date:</strong> {data.date}</p>
      <p><strong>Time:</strong> {data.time}</p>
    </div>
  )
}

export default ConfirmationMessage
