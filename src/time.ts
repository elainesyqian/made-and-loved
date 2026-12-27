type Time = { minutes?: number | null; timeLabel: string };

/** "45 min", "1 hr", "1 hr 30 min", or the timeLabel if there is one. */
export function formatTime({ minutes, timeLabel }: Time) {
  if (timeLabel || !minutes) return timeLabel;
  const hr = Math.floor(minutes / 60);
  const min = minutes % 60;
  return [hr && `${hr} hr`, min && `${min} min`].filter(Boolean).join(' ');
}

/** A recipe with a timeLabel (e.g. "overnight") never counts as under 30 min. */
export function isUnder30({ minutes, timeLabel }: Time) {
  return !timeLabel && !!minutes && minutes <= 30;
}
