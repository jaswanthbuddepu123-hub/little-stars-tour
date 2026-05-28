import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'
import './Home.css'

function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />

      <div className="about-section container">
        <h2>About Our Preschool</h2>

        <p>
          Little Stars Preschool helps children learn in a fun and caring
          environment. We focus on creativity, communication and joyful learning.
        </p>
      </div>

      <Footer />
    </div>
  )
}

export default Home
