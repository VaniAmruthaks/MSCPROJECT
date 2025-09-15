import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from '../src/pages/Register'
import Userlogin from '../src/pages/Userlogin'

function App() {
 

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/register" element={<Register/>}/>
       <Route path="/login" element={<Userlogin/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
