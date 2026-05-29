import React from 'react'
import HomeBuyingHero from './components/HomeBuyingHero/HomeBuyingHero.jsx'
import MoneyBackSection from './components/MoneyBackSection/MoneyBackSection.jsx'
import NumberSection from './components/NumberSection/NumberSection.jsx'
import StickyOfferBar from './components/StickyOfferBar/StickyOfferBar.jsx'
import TestimonialsSection from './components/TestimonialsSection/TestimonialsSection.jsx'
import WhatYouGet from './components/WhatYouGet/WhatYouGet.jsx'
import WhyChooseBrickfolio from './components/WhyChooseBrickfolio/WhyChooseBrickfolio.jsx'
import Challenges from './components/Challenges/Challenges.jsx'
import ConsultationAudience from './components/ConsultationAudience/ConsultationAudience.jsx'
import FaqSection from './components/FaqSection/FaqSection.jsx'

const App = () => {
  return (
    <div>
      <HomeBuyingHero/>
      <WhatYouGet/>
      <Challenges/>
      <NumberSection/>  
      <ConsultationAudience/>  
      <WhyChooseBrickfolio/>
      <TestimonialsSection/> 
      <MoneyBackSection/>
      <FaqSection/>
      <StickyOfferBar/>
    </div>
  )
}

export default App
