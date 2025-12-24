import { useAtom } from 'jotai';
import { tasksAtom } from '../store/taskContext';
import TaskItem from './TaskItem';

const TaskList = () => {
  const [tasks] = useAtom(tasksAtom);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 dark:text-gray-400">No tasks yet. Add your first task!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;