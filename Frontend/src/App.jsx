import './css/App.css'
// import MovieCard from './components/MovieCard'
import Home from './pages/Home';
import Favorite from './pages/Favourite';
import NavBar from './components/NavBar';
import {Routes, Route} from 'react-router-dom'

function App() {

  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/favorite' element={<Favorite />}></Route>
        </Routes>
      </main>
    </div>
  )
}

export default App
