import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAtom } from 'jotai';
import { darkModeAtom } from './store/taskContext';
import Header from './components/Header';
import Home from './pages/Home';
import Stats from './pages/Stats';

function App() {
  const [isDarkMode] = useAtom(darkModeAtom);

  return (
    <Router>
      <div className={isDarkMode ? 'dark' : ''}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
          
          {/* Simple Footer */}
          <footer className="mt-10 py-6 text-center text-gray-600 dark:text-gray-400 text-sm">
            <div className="container mx-auto px-4">
              <p>Task Tracker Pro • Made with React & Tailwind CSS</p>
            </div>
          </footer>
        </div>
      </div>
    </Router>
  );
}

export default App;