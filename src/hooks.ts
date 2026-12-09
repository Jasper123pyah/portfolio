import {useEffect, useState} from 'react';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Amsterdam',
  hour: '2-digit',
  minute: '2-digit',
});

/** The time in the Netherlands, as HH:MM. */
export function useLocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock.format(new Date())), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function ageOn(birthDate: Date, today = new Date()) {
  let age = today.getFullYear() - birthDate.getFullYear();
  const months = today.getMonth() - birthDate.getMonth();
  if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
