import React from 'react';

const StatsDashboard = ({ completedTasks, totalTasks, habits, windowSize }) => {
    const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    return (
    <div className="stats-dashboard">
        <h2>الإحصائيات</h2>
        <div className="stats-container">
        <div className="stat-card">
            <h3>المهام المكتملة</h3>
            <p>{completedTasks}/{totalTasks}</p>
            <p>{completionPercentage}%</p>
        </div>
        <div className="stat-card">
            <h3>العادات</h3>
            <p>{habits.length}</p>
        </div>
    </div>
    <div className="window-size">
        <p>حجم النافذة: {windowSize.width} × {windowSize.height}</p>
    </div>
    </div>
);
};

export default StatsDashboard;
