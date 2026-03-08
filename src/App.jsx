import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import { useMovieContext } from './context/MovieContext'

const AppShell = () => {
  const { searchTerm, setSearchTerm } = useMovieContext()

  return (
    <>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} showSearch={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f0d23',
            color: '#cecefb',
            border: '1px solid rgba(206,206,251,0.15)',
          },
        }}
      />
    </>
  )
}

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
)

export default App