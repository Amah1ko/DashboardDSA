import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import SearchingPage from './pages/SearchingPage.jsx';
import SortingPage from './pages/SortingPage.jsx';
import StackPage from './pages/StackPage.jsx';
import QueuePage from './pages/QueuePage.jsx';
import LinkedListPage from './pages/LinkedListPage.jsx';
import HashingPage from './pages/HashingPage.jsx';

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/searching" element={<SearchingPage />} />
        <Route path="/sorting" element={<SortingPage />} />
        <Route path="/stack" element={<StackPage />} />
        <Route path="/queue" element={<QueuePage />} />
        <Route path="/linked-list" element={<LinkedListPage />} />
        <Route path="/hashing" element={<HashingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
