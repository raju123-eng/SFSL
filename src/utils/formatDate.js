import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';
import utc from 'dayjs/plugin/utc';

dayjs.extend(relativeTime);
dayjs.extend(duration);
dayjs.extend(utc);

export const formatDate = (date) => {
  if (!date) return 'N/A';
  return dayjs(date).format('DD MMM YYYY, HH:mm');
};

export const formatRelative = (date) => {
  if (!date) return '';
  return dayjs(date).fromNow();
};

export const formatDateShort = (date) => {
  if (!date) return 'N/A';
  return dayjs(date).format('DD MMM YYYY');
};

export const isExpired = (expiryTime) => {
  if (!expiryTime) return false;
  return dayjs().isAfter(dayjs(expiryTime));
};

export const getExpiryCountdown = (expiryTime) => {
  if (!expiryTime) return null;
  const diff = dayjs(expiryTime).diff(dayjs());
  if (diff <= 0) return 'Expired';
  const d = dayjs.duration(diff);
  if (d.hours() > 0) return `${d.hours()}h ${d.minutes()}m left`;
  return `${d.minutes()}m left`;
};
