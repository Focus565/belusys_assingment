
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import StudentPage from './pages/Students/StudentPage';
import ClassroomPage from './pages/Classrooms/ClassroomPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<Navigate to="/students" replace />}
          />
          <Route path="/students" element={<StudentPage />} />
          <Route path="/classrooms" element={<ClassroomPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
