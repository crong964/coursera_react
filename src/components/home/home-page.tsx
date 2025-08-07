import SectionHero from './section-hero/section-hero'
import Main from './main/main'
import SectionHero2 from './section-hero2/section-hero'
import { useState } from 'react'
function Home() {
  const [s, sS] = useState(false)
  return (
    <>
      <SectionHero></SectionHero>
      <Main></Main>
      <SectionHero2></SectionHero2>
      
    </>
  )
}

export default Home
