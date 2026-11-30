import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Check, Calendar, Clock } from 'lucide-react';

export default function TimelineBoard() {
  const { state, dispatch } = useApp();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const sortedTasks = [...state.tasks].sort((a, b) => new Date(a.date) - new Date(b.date));

  const handleAdd = () => {
    if (!newTaskTitle.trim() || !newTaskDate) return;
    dispatch({
      type: 'ADD_TASK',
      payload: {
        id: `task-${Date.now()}`,
        title: newTaskTitle.trim(),
        date: newTaskDate,
        completed: false
      }
    });
    setNewTaskTitle('');
    setNewTaskDate('');
    setShowAdd(false);
  };

  const toggleTask = (task) => {
    dispatch({ type: 'UPDATE_TASK', payload: { ...task, completed: !task.completed } });
  };

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-surface-900">Timeline</h3>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="btn-primary text-sm py-1.5 px-3"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {showAdd && (
        <div className="flex items-end gap-3 mb-5 p-4 bg-surface-50 rounded-lg animate-fade-in">
          <div className="flex-1">
            <label className="block text-xs font-medium text-surface-500 mb-1">Task</label>
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="input-field"
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-surface-500 mb-1">Date</label>
            <input
              type="date"
              value={newTaskDate}
              onChange={e => setNewTaskDate(e.target.value)}
              className="input-field"
              min={today}
            />
          </div>
          <button onClick={handleAdd} className="btn-primary h-[38px]">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="space-y-0">
        {sortedTasks.length === 0 ? (
          <div className="text-center py-8 text-surface-400">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No tasks yet. Add your first task above.</p>
          </div>
        ) : (
          sortedTasks.map(task => {
            const isOverdue = !task.completed && task.date < today;
            return (
              <div key={task.id} className="timeline-item">
                <div className={`timeline-dot ${task.completed ? 'bg-emerald-500' : isOverdue ? 'bg-red-500' : 'bg-primary-500'}`} />
                <div className={`flex items-center justify-between p-3 rounded-lg border ${
                  task.completed
                    ? 'bg-surface-50 border-surface-100'
                    : isOverdue
                    ? 'bg-red-50 border-red-100'
                    : 'bg-white border-surface-200'
                }`}>
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button
                      onClick={() => toggleTask(task)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        task.completed
                          ? 'bg-emerald-500 border-emerald-500'
                          : 'border-surface-300 hover:border-primary-400'
                      }`}
                    >
                      {task.completed && <Check className="w-3 h-3 text-white" />}
                    </button>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium truncate ${task.completed ? 'line-through text-surface-400' : 'text-surface-900'}`}>
                        {task.title}
                      </p>
                      <p className={`text-xs ${isOverdue ? 'text-red-500 font-medium' : 'text-surface-400'}`}>
                        {task.date}
                        {isOverdue && ' (Overdue)'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 hover:bg-red-50 text-surface-400 hover:text-red-500 rounded-lg transition-colors ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
