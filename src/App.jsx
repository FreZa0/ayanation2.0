import { Header } from './components/Header'
import { Hero } from './components/sections/Hero'
import { Numbers } from './components/sections/Numbers'
import { About } from './components/sections/About'
import { Contacts } from './components/sections/Contacts'
import { Comm } from './components/sections/Comm'

function App() {
  return (
    <div className="min-h-screen w-full bg-[#000000]">
      <Header />
      <Hero />
      <Numbers/>
      <About />
      <Comm />
      <Contacts />
    </div>
  )
}

export default App