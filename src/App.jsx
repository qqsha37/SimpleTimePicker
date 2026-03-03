import React, { useState } from 'react';
import TimePicker from './TimePicker';

function App() {
  const [time, setTime] = useState({ hour: 12, minute: 0 });

  const handleTimeChange = (newTime) => {
    setTime(newTime);
    console.log('Выбрано время:', newTime);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>TimePicker</h3>
      
      <TimePicker 
        initialHour={14}
        initialMinute={30}
        onChange={handleTimeChange}
      />

      <div style={{ marginTop: '20px', fontFamily: 'monospace' }}>
        Выбрано: {time.hour.toString().padStart(2, '0')}:
        {time.minute.toString().padStart(2, '0')}
      </div>
    </div>
  );
}

export default App;