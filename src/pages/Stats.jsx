import { useAtom } from 'jotai';
import { 
  totalTasksAtom, 
  completedTasksAtom, 
  remainingTasksAtom,
  darkModeAtom 
} from '../store/taskContext';
import { Link } from 'react-router-dom';

const Stats = () => {
  const [isDarkMode] = useAtom(darkModeAtom);
  const [totalTasks] = useAtom(totalTasksAtom);
  const [completedTasks] = useAtom(completedTasksAtom);
  const [remainingTasks] = useAtom(remainingTasksAtom);

  const completionPercentage = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;

  const stats = [
    { label: 'Total Tasks', value: totalTasks, color: 'bg-gradient-to-r from-blue-500 to-cyan-500', icon: '📋' },
    { label: 'Completed', value: completedTasks, color: 'bg-gradient-to-r from-green-500 to-emerald-500', icon: '✅' },
    { label: 'Pending', value: remainingTasks, color: 'bg-gradient-to-r from-yellow-500 to-orange-500', icon: '⏳' },
    { label: 'Success Rate', value: `${completionPercentage}%`, color: 'bg-gradient-to-r from-purple-500 to-pink-500', icon: '📈' },
  ];

  return (
    <div className="min-h-screen">
      <div className="container mx-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
                  📊 Task Analytics
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  Detailed insights into your productivity
                </p>
              </div>
              
              <Link 
                to="/" 
                className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                ← Back to Tasks
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`${stat.color} text-white p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-white/90">{stat.label}</div>
                  </div>
                  <div className="text-3xl">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Section */}
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6 md:p-8 mb-8`}>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Progress Overview
            </h2>
            
            <div className="mb-8">
              <div className="flex justify-between mb-4">
                <span className="text-gray-700 dark:text-gray-300 font-medium">Task Completion</span>
                <span className="font-bold text-gray-800 dark:text-white">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-green-400 to-emerald-500 h-4 rounded-full transition-all duration-1000"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
            
            {/* Visual Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 dark:bg-gray-700 rounded-xl">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalTasks}</div>
                <div className="text-gray-600 dark:text-gray-300">Total Created</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-gray-700 rounded-xl">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completedTasks}</div>
                <div className="text-gray-600 dark:text-gray-300">Successfully Done</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 dark:bg-gray-700 rounded-xl">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{remainingTasks}</div>
                <div className="text-gray-600 dark:text-gray-300">Waiting for You</div>
              </div>
            </div>
          </div>

          {/* Motivation Section */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-8 shadow-xl">
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Keep Going!</h3>
              <p className="text-lg mb-6">
                {completionPercentage >= 80 
                  ? "Amazing work! You're a productivity superstar! 🌟"
                  : completionPercentage >= 50
                  ? "Great progress! You're more than halfway there! 💪"
                  : "Every task completed is a step forward. Keep it up! 🚀"
                }
              </p>
              <div className="flex justify-center space-x-4">
                <span className="text-2xl">🔥</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">🚀</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;