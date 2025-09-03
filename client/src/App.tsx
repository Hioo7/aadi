import './App.css'
import Landing from './components/landing'
import { BrowserRouter as Router, 
  Routes,
   Route 
  } from 'react-router-dom'
import { StoreRoom } from './components/storeRoom'
import Signup from './pages/Signup'
import SignIn from './pages/Signin'

function App() {
  return (
      <div>
        <Router >
          <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/signup' element={<Signup/>}/>
            <Route path='/signin' element={<SignIn/>}/>
            <Route path='/store' element={<StoreRoom/>} />
          </Routes>
        </Router>
      </div>
  )
}

export default App
