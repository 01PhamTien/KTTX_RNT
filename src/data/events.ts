export type PosterKind = 'hands' | 'guitar' | 'woman' | 'kids' | 'shoes' | 'gala' | 'concert';

export type EventItem = {
  id: string;
  title: string;
  date: string;
  dateShort: string;
  time: string;
  location: string;
  venue: string;
  category: string;
  price: number;
  going: number;
  poster: PosterKind;
  organizer: string;
  about: string;
};

export const EVENTS: EventItem[] = [
  {
    id: 'band',
    title: 'International Band Music Concert',
    date: '14 December, 2021',
    dateShort: 'Dec 14',
    time: 'Tuesday, 4:00PM - 9:00PM',
    location: '36 Guild Street London, UK',
    venue: 'Gala Convention Center',
    category: 'Music',
    price: 120,
    going: 20,
    poster: 'concert',
    organizer: 'Ashfak Sayem',
    about: 'Enjoy your favorite music and a lovely time with your friends and family. Come together for a memorable live concert with artists from around the world.',
  },
  {
    id: 'mother',
    title: 'Jo Malone London’s Mother’s Day Presents',
    date: '28 April, 2021',
    dateShort: 'Apr 28',
    time: 'Wednesday, 5:30PM',
    location: 'Radius Gallery · Santa Cruz, CA',
    venue: 'Radius Gallery',
    category: 'Art',
    price: 60,
    going: 24,
    poster: 'hands',
    organizer: 'David Silbia',
    about: 'Celebrate creativity, connection and thoughtful gifts in a warm community gathering.',
  },
  {
    id: 'jazz',
    title: 'A Virtual Evening of Smooth Jazz',
    date: '1 May, 2021',
    dateShort: 'May 01',
    time: 'Saturday, 2:00PM',
    location: 'Lot 13 · Oakland, CA',
    venue: 'Lot 13',
    category: 'Music',
    price: 45,
    going: 18,
    poster: 'guitar',
    organizer: 'Joan Baker',
    about: 'An intimate evening of smooth jazz, classic instruments and relaxing live performances.',
  },
  {
    id: 'women',
    title: "Women's Leadership Conference 2021",
    date: '24 April, 2021',
    dateShort: 'Apr 24',
    time: 'Saturday, 1:30PM',
    location: '53 Bush St · San Francisco, CA',
    venue: '53 Bush Street',
    category: 'Art',
    price: 75,
    going: 31,
    poster: 'woman',
    organizer: 'Clara Tolson',
    about: 'Meet inspiring speakers and exchange ideas about leadership, creativity and community.',
  },
  {
    id: 'kids',
    title: 'International Kids Safe Parents Night Out',
    date: '23 April, 2021',
    dateShort: 'Apr 23',
    time: 'Friday, 6:00PM',
    location: 'Lot 13 · Oakland, CA',
    venue: 'Lot 13',
    category: 'Food',
    price: 35,
    going: 12,
    poster: 'kids',
    organizer: 'Jennifer Fritz',
    about: 'A friendly family event with activities and a safe, welcoming atmosphere for everyone.',
  },
  {
    id: 'jimi',
    title: 'Collectivity Plays the Music of Jimi',
    date: '21 June, 2021',
    dateShort: 'Jun 21',
    time: 'Monday, 10:00PM',
    location: 'Longboard Margarita Bar',
    venue: 'Longboard Margarita Bar',
    category: 'Music',
    price: 50,
    going: 16,
    poster: 'shoes',
    organizer: 'Eric G. Prickett',
    about: 'A lively night celebrating iconic music, local musicians and a shared love of live performance.',
  },
  {
    id: 'gala',
    title: 'International Gala Music Festival',
    date: '25 April, 2021',
    dateShort: 'Apr 25',
    time: 'Sunday, 10:15AM',
    location: '36 Guild Street London, UK',
    venue: 'Guild Street Hall',
    category: 'Music',
    price: 90,
    going: 40,
    poster: 'gala',
    organizer: 'Ashfak Sayem',
    about: 'A colorful celebration of music, art and international culture.',
  },
];
export const getEvent = (id?: string) => EVENTS.find((event) => event.id === id) ?? EVENTS[0];
