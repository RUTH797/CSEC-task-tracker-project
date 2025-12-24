import { useAtom } from 'jotai';
import { tasksAtom, completedTasksAtom } from '../store/taskContext';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

const Home = () => {
  const [tasks] = useAtom(tasksAtom);
  const [completedTasks] = useAtom(completedTasksAtom);
  
  const completionRate = tasks.length > 0 
    ? Math.round((completedTasks / tasks.length) * 100) 
    : 0;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Welcome to Your Task Manager! ✨
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Organize your tasks and boost your productivity
            </p>
            
            {/* Stats Card */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold">{tasks.length}</div>
                <div className="text-blue-100">Total Tasks</div>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold">{completedTasks}</div>
                <div className="text-green-100">Completed</div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold">{completionRate}%</div>
                <div className="text-purple-100">Progress</div>
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Your Tasks 📋
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Add, complete, or delete your tasks below
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 dark:text-gray-400">Today's Progress</div>
                <div className="text-2xl font-bold text-green-500">{completionRate}%</div>
              </div>
            </div>
            
            <TaskInput />
            <TaskList />
          </div>
          
          {/* Tip Box */}
          <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center">
              <div className="text-3xl mr-4">💡</div>
              <div>
                <h3 className="text-xl font-bold">Pro Tip</h3>
                <p>Break large tasks into smaller steps and celebrate small wins!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;