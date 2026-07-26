import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addNote, deleteNote, updateNote } from './notesSlice';

export default function NotesApp() {
  const notes = useSelector((state) => state.notes.items);
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editingId) {
      dispatch(updateNote({ id: editingId, title, content }));
      setEditingId(null);
    } else {
      dispatch(addNote({ title, content }));
    }

    setTitle('');
    setContent('');
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const handleCancel = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  return (
    <div className="app-wrapper">
      {/* Top Header */}
      <header className="header">
        <div className="badge">Redux Toolkit Project</div>
        <h1>✨ Smart Notes App</h1>
        <p>Manage your daily thoughts and state seamlessly with Redux Toolkit.</p>
      </header>

      {/* Input Form Card */}
      <section className="card form-card">
        <h2>{editingId ? '✏️ Edit Note' : '➕ Create New Note'}</h2>
        <form onSubmit={handleSubmit} className="note-form">
          <input
            type="text"
            placeholder="Note Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
          />
          <textarea
            placeholder="Write your note details here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            className="input-field textarea"
          />
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Save Changes' : 'Add Note'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} className="btn btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Notes Grid Display */}
      <section className="notes-section">
        <div className="section-header">
          <h2>Your Saved Notes</h2>
          <span className="count-pill">{notes.length} Notes</span>
        </div>

        {notes.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-icon">📂</div>
            <h3>No Notes Found</h3>
            <p>Add a new note above to get started!</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <div key={note.id} className="note-card">
                <div className="note-content">
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                </div>
                <div className="note-footer">
                  <button onClick={() => handleEdit(note)} className="btn-icon edit-btn">
                    ✏️ Edit
                  </button>
                  <button onClick={() => dispatch(deleteNote(note.id))} className="btn-icon delete-btn">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}