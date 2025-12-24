import { useState } from 'react';
import { useAtom } from 'jotai';
import { tasksAtom } from '../store/taskContext';
import { PlusCircle, Sparkles } from 'lucide-react';

const TaskInput = () => {
  const [tasks, setTasks] = useAtom(tasksAtom);
  const [taskText, setTaskText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const addTask = () => {
    if (taskText.trim() === '') return;
    
    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks([...tasks, newTask]);
    setTaskText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="mb-8 p-6 bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-xl border border-blue-100 dark:border-gray-700">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mr-3">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Add New Task
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            What do you need to accomplish today?
          </p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-grow">
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Type your task here..."
            className={`w-full p-4 pl-12 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:shadow-lg ${
              isFocused
                ? 'border-blue-400 dark:border-purple-500 bg-white dark:bg-gray-800'
                : 'border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80'
            } text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500`}
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              isFocused ? 'bg-blue-100 dark:bg-purple-900/30' : 'bg-gray-100 dark:bg-gray-700'
            }`}>
              <span className={`text-sm ${isFocused ? 'text-blue-500' : 'text-gray-400'}`}>
                ✏️
              </span>
            </div>
          </div>
          {taskText && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="text-xs text-green-600 dark:text-green-400">✓</span>
              </div>
            </div>
          )}
        </div>
        
        <button
          onClick={addTask}
          disabled={!taskText.trim()}
          className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
            taskText.trim()
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 shadow-lg hover:shadow-xl'
              : 'bg-gray-200 dark:bg-gray-700 cursor-not-allowed'
          } text-white`}
        >
          <PlusCircle className="w-5 h-5" />
          <span>Add Task</span>
        </button>
      </div>
      
      <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center mr-4">
          <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
          <span>Press Enter to add</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
          <span>{tasks.length} tasks total</span>
        </div>
      </div>
    </div>
  );
};

export default TaskInput;