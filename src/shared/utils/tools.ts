import * as moment from 'moment';
import 'moment/locale/id';

export function formatNumber(num: number | string): string {
  if (num === null || num === undefined || num === '') return '';
  const [integerPart, decimalPart] = Number(num).toString().split('.');
  const formattedInt = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimalPart ? `${formattedInt}.${decimalPart}` : formattedInt;
}

export function getDateNow(): string {
  const nowUtc = new Date();
  const jakartaOffsetMs = 7 * 60 * 60 * 1000;
  const jakartaDate = new Date(nowUtc.getTime() + jakartaOffsetMs);

  const year = jakartaDate.getFullYear();
  const month = String(jakartaDate.getMonth() + 1).padStart(2, '0');
  const day = String(jakartaDate.getDate()).padStart(2, '0');
  const hour = String(jakartaDate.getHours()).padStart(2, '0');
  const minute = String(jakartaDate.getMinutes()).padStart(2, '0');
  const second = String(jakartaDate.getSeconds()).padStart(2, '0');
  const ms = String(jakartaDate.getMilliseconds()).padStart(3, '0');

  return `${year}-${month}-${day}T${hour}:${minute}:${second}.${ms}+07:00`;
}

export function formatSelectedDateUtc(date: any) {
  const d = moment(date.replace('Z', '')).format('DD MMMM YYYY HH:mm');

  return d;
}

export function getDateByValue(params: { value: string }) {
  const d = new Date(params.value);
  var getYear = d.toLocaleString('default', { year: 'numeric' });
  var getMonth = d.toLocaleString('default', { month: '2-digit' });
  var getDay = d.toLocaleString('default', { day: '2-digit' });

  var seconds = d.toLocaleString('default', { timeZone: 'Asia/Jakarta', second: '2-digit' });
  var minutes = d.toLocaleString('default', { minute: '2-digit' });
  var hours = d.toLocaleTimeString('id-ID', {
    hour12: false,
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
  });

  var dateFormat =
    getYear +
    '-' +
    getMonth +
    '-' +
    getDay +
    'T' +
    (hours.length === 1 ? `0${hours}` : hours) +
    ':' +
    (minutes.length === 1 ? `0${minutes}` : minutes) +
    ':' +
    (seconds.length === 1 ? `0${seconds}` : seconds) +
    '.' +
    d.getMilliseconds() +
    'Z';

  return dateFormat;
}
