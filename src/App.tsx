import './App.css'
import Header from './header/Header'
import Section1 from './widgets/section1/Section1'
import Section2 from './widgets/section2/Section2'
import Tabs from './tabs/Tabs'
import Section3 from './widgets/section3/Section3'
import Section4 from './widgets/section4/Section4'
import Section5 from './widgets/section5/Section5'
import Section6 from './widgets/section6/Section6'
import Footer from './footer/Footer'
function App() {
  return (
    <div className='container'>
      <Header/>
      <Tabs/>
      <Section1/>
      <Section2/>
      <Section3/>
      <Section4/>
      <Section5/>
      <Section6/>
      <Footer/>
    </div>
  )
}

export default App
