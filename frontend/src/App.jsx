import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetailPage from './pages/NoteDetailPage';
import { toast } from 'react-hot-toast';

const App = () => {
  return (
    <div data-theme="light" className="min-h-screen w-full p-4">
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/create' element={<CreatePage />} />
      <Route path='/notes/:id' element={<NoteDetailPage />} />

    </Routes>
  </div>
  )
}

export default App