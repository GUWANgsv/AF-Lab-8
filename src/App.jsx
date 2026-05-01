import React from 'react'
import NavBar from './components/NavBar'
import Greeting from './components/Greeting'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Banner from './components/Banner'
import Testimonial from './components/Testimonial'

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <Banner />
        <Greeting />

        <section className="cards">
          <Card
            image="https://via.placeholder.com/150"
            title="Product A"
            description="A short description of Product A."
          />
          <Card
            image="https://via.placeholder.com/150"
            title="Product B"
            description="A short description of Product B."
          />
        </section>

        <div className="cta">
          <Button size="large" variant="primary">Buy Now</Button>
          <Button size="small" variant="secondary">Learn More</Button>
        </div>

        <Testimonial
          quote="This product changed my life!"
          name="Alex Doe"
          photo="https://via.placeholder.com/64"
        />
      </main>

      <Footer />
    </div>
  )
}
