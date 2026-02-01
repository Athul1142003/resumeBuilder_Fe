
import { Route, Routes } from 'react-router-dom'
import './App.css'
import ResumeGenerator from './Pages/ResumeGenerator'
import Form from './Pages/Form'
import History from './Pages/History'
import Home from './Pages/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'

function App() {
  

  return (
    <>
    <Header/>
     <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/resumeGen' element={<ResumeGenerator/>}/>
      <Route path='/form' element={<Form/>}/>
      <Route path='/history' element={<History/>}/>
      


     </Routes>
     <Footer />
    </>
  )
}

export default App
