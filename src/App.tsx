
import './App.css'
import BoostBar from './components/BoostBar'
import Cards from './components/cards'
import CTA from './components/CTA'
import Footer from './components/footer'
import Header from './components/header'
import LinkList from './components/LinkList'
import ShorteningBar from './components/ShorteningBar'
import Statistics from './components/Statistics'

function App() {


  return (
    <>
      <Header/>
      <CTA/>
      <ShorteningBar/>
      <LinkList/>
      <Statistics/>
      <Cards/>
      <BoostBar/>
      <Footer/>
    </>
  )
}

export default App
