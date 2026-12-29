import Hero from '../../components/home/Hero'
import Services from '../../components/home/Services'
import Tools from '../../components/home/Tools'
import Packs from '../../components/home/Packs'
import MiniAgent from '../../components/home/MiniAgent'
import About from '../../components/home/About'

export default function Home() {
  return (
    <>
      <Hero />
      <Tools />
      <Services />
      <Packs />
      <MiniAgent />
      <About />
    </>
  )
}