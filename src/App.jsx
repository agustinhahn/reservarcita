import React from 'react';
import BookingForm from './components/BookingForm';
import BackgroundElements from './components/BackgroundElements';
import './App.css';

function App() {
  return (
    <>
      <BackgroundElements />
      <div className="app-container">
        <BookingForm />
      </div>
    </>
  );
}

export default App;
