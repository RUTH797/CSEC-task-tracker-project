import { useAtom } from 'jotai';
import { darkModeAtom } from '../store/taskContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useAtom(darkModeAtom);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header className={`p-4 md:p-6 shadow-lg ${isDarkMode ? 'bg-gradient-to-r from-gray-800 to-gray-900' : 'bg-gradient-to-r from-blue-600 to-purple-600'}`}>
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <Link to="/" className="text-white hover:no-underline">
          <h1 className="text-2xl md:text-3xl font-bold text-white">🚀 Task Tracker Pro</h1>
        </Link>
        
        <div className="flex items-center space-x-6">
          <nav className="flex space-x-6">
            <Link to="/" className="text-white hover:text-yellow-200 transition-colors font-medium">
              🏠 Home
            </Link>
            <Link to="/stats" className="text-white hover:text-yellow-200 transition-colors font-medium">
              📊 Stats
            </Link>
          </nav>
          
          <button
            onClick={toggleDarkMode}
            className={`p-3 rounded-full ${isDarkMode ? 'bg-yellow-100 text-gray-900' : 'bg-gray-800 text-white'} transition-all duration-300 hover:scale-110`}
          >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;