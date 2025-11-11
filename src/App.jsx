import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SharedFiles from './pages/SharedFiles';
import Upload from './pages/Upload';
import EditFile from './pages/EditFile';
import Permissions from './pages/Permissions';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/shared" element={<SharedFiles />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/file/:id/edit" element={<EditFile />} />
          <Route path="/file/:id/permissions" element={<Permissions />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;