import './Navbar.css'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="navbar">
      <div className="container nav-flex">
        <h2>Little Stars</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/booking">Book Tour</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
