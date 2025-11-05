import React, { memo } from 'react';

const TaskList = memo(({ tasks, onToggle, onDelete }) => {
return (
    <ul className="task-list">
    {tasks.map(task => (
        <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
        <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
        />
        <span>{task.text}</span>
        <button onClick={() => onDelete(task.id)}>حذف</button>
        </li>
    ))}
    </ul>
);
});
export default TaskList;
