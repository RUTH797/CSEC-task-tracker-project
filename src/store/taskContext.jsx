import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

// Dark mode state with localStorage persistence
export const darkModeAtom = atomWithStorage('darkMode', false);

// Tasks state with localStorage persistence
export const tasksAtom = atomWithStorage('tasks', []);

// Derived atoms for stats
export const totalTasksAtom = atom((get) => get(tasksAtom).length);
export const completedTasksAtom = atom((get) => 
  get(tasksAtom).filter(task => task.completed).length
);
export const remainingTasksAtom = atom((get) => 
  get(tasksAtom).filter(task => !task.completed).length
);