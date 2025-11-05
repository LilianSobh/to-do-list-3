import React, { useState } from 'react';
// // لإنشاء معرفات فريدة
import { v4 as uuidv4 } from 'uuid';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
// // استيراد مكونات Recharts
import { BarChart, Bar, YAxis, XAxis, CartesianGrid, Tooltip, Legend,} from 'recharts';
import './HabitTracker.css';

const HabitTracker = ({ habits, onAddHabit, onTrackHabit, onDeleteHabit }) => {
  const [newHabit, setNewHabit] = useState('');
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [showChart, setShowChart] = useState(false);
  const [followDays, setFollowDays] = useState(false);
  const [error, setError] = useState(null);

  const handleAddHabit = () => {
    if (newHabit.trim() === '') {
      setError('يجب كتابة اسم العادة!');
      return;
    }
    try {
      const newHabitData = {
        id: uuidv4(),
        name: newHabit,
        trackedDays: [],
      };
      onAddHabit(newHabitData);
      setNewHabit('');
      setError(null);
    } catch (error) {
      setError(`حدث خطأ: ${error.message}`);
    }
  };

  const handleTrackHabit = (id, habit) => {
    const today = new Date().toISOString().split('T')[0];
    if(showChart){
      handleCloseChart();
      try {
        onTrackHabit(id, today);
        setError(null);// نلغي الخطأ السابق
        setSelectedHabit(habit);
        setFollowDays(true);
      } catch (error) {
        setError(`حدث خطأ أثناء تتبع العادة: ${error.message}`);
      };
    }else{
      try {
        onTrackHabit(id, today);
        setError(null);// نلغي الخطأ السابق
        setSelectedHabit(habit);
        setFollowDays(true);
      } catch (error) {
        setError(`حدث خطأ أثناء تتبع العادة: ${error.message}`);
      };
    }
  }

  const handleShowChart = (habit) => {
    if(followDays) {
      handleCloseFollow();
      setSelectedHabit(habit);
      setShowChart(true);
    }else{
      setSelectedHabit(habit);
      setShowChart(true);
    }
  };  

  const handleCloseChart = () => {
    setShowChart(false);
    setSelectedHabit(null); // نلغي اختيار العادة
  };

  const handleCloseFollow = () => {
    setFollowDays(false);
  };

  const handleDeleteHabit = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذه العادة؟')) {
      onDeleteHabit(id);
    }
  };

  //   // بيانات أيام الأسبوع
  const daysOfWeek = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  // // تحضير البيانات للرسم البياني:
  const chartData = selectedHabit
  ? daysOfWeek.map((day, index) => {
    const dayDate = new Date();
    dayDate.setDate(dayDate.getDate() - (6 - index));
    const dateStr = dayDate.toISOString().split('T')[0];
    return {
      name: day, // اسم اليوم
      tracked: selectedHabit.trackedDays.includes(dateStr) ? 1 : 0, // 1 إذا تم تتبعه، 0 إذا لم يتم
    };
  }) : [];

  const tileClassName = ({ date, view }) => {
    if (view === 'month' && selectedHabit) {
      const dateStr = date.toISOString().split('T')[0];
      if (selectedHabit.trackedDays.some(d => d.startsWith(dateStr))) {
        return 'tracked-day';
      }
    }
    return null;
  };

return (
  <div className="habit-tracker">
    {error && <div className="error-message">{error}</div>}
    <div className="input-group">
      <input
       type="text"
       value={newHabit}
       onChange={(e) => setNewHabit(e.target.value)}
       onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
       placeholder="أضف عادة جديدة..."
      />
      <button onClick={handleAddHabit}>إضافة</button>
    </div>
    <div className="habit-grid">
      {habits.map((habit) => (
        <div key={habit.id} className="habit-card">
          <h3>{habit.name}</h3>
          <div className="habit-actions">
            <button className="track-btn" onClick={() => handleTrackHabit(habit.id)}>تتبع اليوم</button>
            <button className="chart-btn" onClick={() => handleShowChart(habit)}>عرض التقدم</button>
            <button className="delete-btn" onClick={() => handleDeleteHabit(habit.id)}>حذف العادة</button>
          </div>
        </div>
      ))}
    </div>

    {showChart && selectedHabit &&  (
      <div className="follow-cotainer">
        <div className="chart-modal">
          <div className="chart-content">
            <h3>عرض التقدم لعادة: {selectedHabit.name}</h3>
            <button className="close-btn" onClick={handleCloseChart}>&times;</button>
            <BarChart width={500} height={300} data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="tracked" fill="#8884d8" />
          </BarChart>
        </div>
      </div>
    </div>
  )}
  {followDays && (
    <div className="follow-cotainer">
      <div className="chart-modal">
        <div className="chart-content">
          <h3>تتبع اليوم لعادة</h3>
          <button className="close-btn" onClick={handleCloseFollow}>&times;</button>
          <Calendar tileClassName={tileClassName} />
        </div>
      </div>
    </div>
  )}
</div>
);
};

export default HabitTracker;