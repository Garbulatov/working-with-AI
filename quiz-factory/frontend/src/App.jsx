// Какой экран открывать по какому адресу.
import { Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout.jsx';
import Onboarding from './pages/Onboarding/Onboarding.jsx';
import Trends from './pages/Trends/Trends.jsx';
import Source from './pages/Source/Source.jsx';
import Quizzes from './pages/Quizzes/Quizzes.jsx';
import Play from './pages/Play/Play.jsx';
import Editor from './pages/Editor/Editor.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Onboarding />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/source/:title" element={<Source />} />
        <Route path="/quizzes" element={<Quizzes />} />
        <Route path="/quizzes/:id/play" element={<Play />} />
        <Route path="/quizzes/:id/edit" element={<Editor />} />
      </Route>
    </Routes>
  );
}
