
import './App.css'
import { AppProviders } from './components/appProviders'
import BoostBar from './components/BoostBar'
import Cards from './components/Cards'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Header from './components/Header'
import LinkList from './components/LinkList'
import ShorteningBar from './components/ShorteningBar'
import Statistics from './components/Statistics'

function App() {


  return (
    <>
    <div className="upper-body">
      <AppProviders>
        <Header/>
        <CTA/>
        <ShorteningBar/>
        <LinkList/>
        <Statistics/>
        <Cards/>
        <BoostBar/>
        <Footer/>
      </AppProviders>
    </div>
    </>
  )
}

export default App
