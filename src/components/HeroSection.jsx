import './HeroSection.css'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <div className="hero">
      <div className="container hero-content">
        <div>
          <h1>Welcome to Little Stars Preschool</h1>

          <p>
            A happy and safe learning place for your children.
            Book a centre tour and meet our teachers.
          </p>

          <Link to="/booking">
            <button>Book a Tour</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
