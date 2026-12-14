import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StandardPage from './pages/StandardPage';
import ToolPage from './pages/ToolPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/standards/:id" element={<StandardPage />} />
        <Route path="/tools/:id" element={<ToolPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}
