import React, { useState } from 'react';

const TimePicker = ({ initialHour = 12, initialMinute = 0, onChange }) => {
  const [hour, setHour] = useState(initialHour);
  const [minute, setMinute] = useState(initialMinute);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleHourChange = (e) => {
    const newHour = parseInt(e.target.value);
    setHour(newHour);
    if (onChange) onChange({ hour: newHour, minute });
  };

  const handleMinuteChange = (e) => {
    const newMinute = parseInt(e.target.value);
    setMinute(newMinute);
    if (onChange) onChange({ hour, minute: newMinute });
  };

  return (
    <div style={{ display: 'flex', gap: '10px', fontFamily: 'monospace' }}>
      <select 
        value={hour} 
        onChange={handleHourChange}
        style={{ fontSize: '16px', padding: '5px' }}
      >
        {hours.map(h => (
          <option key={h} value={h}>
            {h.toString().padStart(2, '0')}
          </option>
        ))}
      </select>

      <span style={{ fontSize: '20px', alignSelf: 'center' }}>:</span>

      <select 
        value={minute} 
        onChange={handleMinuteChange}
        style={{ fontSize: '16px', padding: '5px' }}
      >
        {minutes.map(m => (
          <option key={m} value={m}>
            {m.toString().padStart(2, '0')}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TimePicker;