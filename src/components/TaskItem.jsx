import { useAtom } from 'jotai';
import { tasksAtom } from '../store/taskContext';
import { Check, Trash2, Clock, Star } from 'lucide-react';

const TaskItem = ({ task }) => {
  const [tasks, setTasks] = useAtom(tasksAtom);

  const toggleCompletion = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter(task => task.id !== id);
    setTasks(filteredTasks);
  };

  const getPriorityColor = () => {
    const priority = Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low';
    return priority === 'high' ? 'bg-red-500' : priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <li className={`group mb-4 p-5 rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-1 ${
      task.completed 
        ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-l-4 border-green-500' 
        : 'bg-gradient-to-r from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 border-l-4 border-blue-400'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-grow">
          <button
            onClick={() => toggleCompletion(task.id)}
            className={`relative mt-1 flex-shrink-0 w-7 h-7 rounded-full border-2 transition-all duration-300 ${
              task.completed
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-transparent'
                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-purple-400'
            }`}
          >
            {task.completed && (
              <Check className="absolute inset-0 m-auto w-4 h-4 text-white" />
            )}
          </button>
          
          <div className="flex-grow min-w-0">
            <div className="flex items-center space-x-3 mb-2">
              <span className={`${task.completed 
                ? 'line-through text-gray-500 dark:text-gray-400' 
                : 'text-gray-800 dark:text-gray-100'} text-lg font-medium truncate`}>
                {task.text}
              </span>
              <div className={`w-2 h-2 rounded-full ${getPriorityColor()}`}></div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{task.createdAt ? formatDate(task.createdAt) : 'Today'}</span>
              </div>
              {task.completed && (
                <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                  <Star className="w-4 h-4" />
                  <span className="font-medium">Completed</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <button
          onClick={() => deleteTask(task.id)}
          className="ml-4 p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white transition-all duration-300 opacity-0 group-hover:opacity-100 transform hover:scale-110"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      
      {!task.completed && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Click the circle to mark as complete
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.random() * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

export default TaskItem;