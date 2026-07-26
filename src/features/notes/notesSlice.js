import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, title: 'Welcome Note', content: 'Explore Redux Toolkit with this mini app!' }
  ]
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: (state, action) => {
      state.items.push({
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content
      });
    },
    deleteNote: (state, action) => {
      state.items = state.items.filter((note) => note.id !== action.payload);
    },
    updateNote: (state, action) => {
      const { id, title, content } = action.payload;
      const existingNote = state.items.find((note) => note.id === id);
      if (existingNote) {
        existingNote.title = title;
        existingNote.content = content;
      }
    }
  }
});

export const { addNote, deleteNote, updateNote } = notesSlice.actions;
export default notesSlice.reducer;