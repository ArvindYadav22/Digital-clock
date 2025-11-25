function updateClocks() {
  const now = new Date();

  // Helper to format time
  const formatTime = (date, timeZone) => {
    return date.toLocaleTimeString('en-US', {
      timeZone,
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Helper to format date
  const formatDate = (date, timeZone) => {
    return date.toLocaleDateString('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  // Helper for mini clocks (no seconds)
  const formatMiniTime = (date, timeZone) => {
    return date.toLocaleTimeString('en-US', {
      timeZone,
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Local Time
  document.getElementById('local-clock').textContent = now.toLocaleTimeString('en-US', { hour12: false });
  document.getElementById('local-date').textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // World Clocks Configuration
  const clocks = [
    { id: 'usa', zone: 'America/New_York' },
    { id: 'dubai', zone: 'Asia/Dubai' },
    { id: 'australia', zone: 'Australia/Sydney' },
    { id: 'china', zone: 'Asia/Shanghai' },
    { id: 'japan', zone: 'Asia/Tokyo' }
  ];

  clocks.forEach(clock => {
    const timeEl = document.getElementById(`${clock.id}-clock`);
    const dateEl = document.getElementById(`${clock.id}-date`);
    
    if (timeEl && dateEl) {
      timeEl.textContent = formatMiniTime(now, clock.zone);
      dateEl.textContent = formatDate(now, clock.zone);
    }
  });
}

// Update immediately and then every second
updateClocks();
setInterval(updateClocks, 1000);
