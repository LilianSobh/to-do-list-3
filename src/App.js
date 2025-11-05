// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
// ////////////////////////////////
//------------PROJECT------------//
//////////////////////////////
import React, { useState, useEffect, useRef, useMemo, useCallback, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, toggleTask, deleteTask, fetchTasks } from './features/tasks/tasksSlice';
import { addHabit, trackHabit, deleteHabit } from './features/habits/habitsSlice';
import TaskList from './Components/TaskList';
import HabitTracker from './Components/HabitTracker';
import StatsDashboard from './Components/StatsDashboard';
import ThemeToggle from './Components/ThemeToggle';
import Notification from './Components/Notification';
import { ThemeContext } from './context/ThemeContext';
import useWindowSize from './hooks/useWindowSize';


function App() {
  const [newTask, setNewTask] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  const taskInputRef = useRef(null);
  const notificationRef = useRef(null);

  const { theme, toggleTheme } = useContext(ThemeContext);

  const tasks = useSelector(state => state.tasks.items);
  const habits = useSelector(state => state.habits.items);

  const dispatch = useDispatch();
  const windowSize = useWindowSize();

  useEffect(() => {
      dispatch(fetchTasks());
      taskInputRef.current.focus();
    }, [dispatch]);
  
    useEffect(() => {
      if (showNotification) {
        const timer = setTimeout(() => setShowNotification(false), 3000);
        return () => clearTimeout(timer);
      }
    }, [showNotification]);

    const completedTasks = useMemo(() => {
        return tasks.filter(task => task.completed).length;
    }, [tasks]);

  const handleAddTask = useCallback(() => {
    if (newTask.trim()) {
      dispatch(addTask({
        id: Date.now(),
        text: newTask,
        completed: false,
        createdAt: new Date().toISOString()
    }));
    setNewTask('');
    setShowNotification(true);
    }
  }, [newTask, dispatch]);

  const onTrackHabit = (id, date) => dispatch(trackHabit({ id, date }));
  const onAddHabit = habit => dispatch(addHabit(habit));
  const onDeleteHabit = id => dispatch(deleteHabit(id));

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>مدير المهام الذكي</h1>
        <ThemeToggle toggleTheme={toggleTheme} />
      </header>

      <main>
        <section className="task-section">
          <h2>المهام اليومية</h2>
          <div className="input-group">
            <input
             ref={taskInputRef}
             type="text"
             value={newTask}
             onChange={(e) => setNewTask(e.target.value)}
             onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
             placeholder="أضف مهمة جديدة..."
            />
            <button onClick={handleAddTask}>إضافة</button>
          </div>
          <TaskList
           tasks={tasks}
           onToggle={id => dispatch(toggleTask(id))}
           onDelete={id => dispatch(deleteTask(id))}
          />
        </section>
        <section className="habit-section">
         <HabitTracker
          habits={habits}
          onAddHabit={onAddHabit}
          onTrackHabit={onTrackHabit}
          onDeleteHabit={onDeleteHabit}
        />
        </section>
        <section className="stats-section">
          <StatsDashboard
           completedTasks={completedTasks}
           totalTasks={tasks.length}
           habits={habits}
           windowSize={windowSize}
          />
        </section>
    </main>

    <Notification
     ref={notificationRef}
     show={showNotification}
     message="تمت إضافة المهمة بنجاح!"
    />
    </div>
  );
}

export default App;