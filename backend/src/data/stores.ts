export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  lat?: number;
  lng?: number;
}

export const storesData: Store[] = [
  {
    id: '1',
    name: 'УДОМА на Первомайской',
    address: 'г. Могилёв, ул. Первомайская, 52',
    phone: '+375 222 74-85-96',
    hours: '8:00 - 22:00',
  },
  {
    id: '2',
    name: 'УДОМА на Космонавтов',
    address: 'г. Могилёв, пр-т Космонавтов, 15',
    phone: '+375 222 74-85-97',
    hours: '8:00 - 22:00',
  },
  {
    id: '3',
    name: 'УДОМА в Бобруйске',
    address: 'г. Бобруйск, ул. Социалистическая, 84',
    phone: '+375 225 72-45-68',
    hours: '8:00 - 21:00',
  },
  {
    id: '4',
    name: 'УДОМА в Осиповичах',
    address: 'г. Осиповичи, ул. Ленинская, 28',
    phone: '+375 2235 5-67-89',
    hours: '8:00 - 21:00',
  },
  {
    id: '5',
    name: 'УДОМА на Ленина',
    address: 'г. Могилёв, ул. Ленина, 10',
    phone: '+375 222 74-85-98',
    hours: '8:00 - 22:00',
  },
  {
    id: '6',
    name: 'УДОМА на Мира',
    address: 'г. Могилёв, ул. Мира, 25',
    phone: '+375 222 74-85-99',
    hours: '8:00 - 22:00',
  },
];
