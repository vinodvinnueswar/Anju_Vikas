import React from 'react'
import Intro from '../components/Intro'
import Location from '../components/Location'
import Gallery from '../components/Gallery'
import Events from '../components/Event'
import BestWishes from '../components/BestWishes'
import RSVP from '../components/Rsvp'

const Home = () => {
  return (
    <div>
        <Intro/>
        <Location/>
        <Gallery/>
        <Events/>
        <BestWishes/>
        <RSVP/>
    </div>
  )
}

export default Home