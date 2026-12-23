'use strict';

// Everything that changes on the site lives in this file.

const SOCIAL = [
  { name: 'Instagram', note: '@youngcutta', icon: 'instagram', url: 'https://instagram.com/youngcutta' },
  { name: 'X', note: '@augustlotas', icon: 'x', url: 'https://x.com/augustlotas' },
  { name: 'YouTube', note: '@lotasrecords', icon: 'youtube', url: 'https://youtube.com/@lotasrecords' },
  { name: 'Discord', note: 'Join the server', icon: 'discord', url: 'https://discord.gg/BTSzqGGmF' },
];

// His BeatStars store number. With it, the whole BeatStars store (cart and checkout)
// runs inside the page. Without it, the beat list below shows and Buy opens BeatStars.
// Where to find it: BeatStars Studio > Features > Players > "Embeddable code",
// the number after "storeId=".
const BLAZE_STORE_ID = '153503';

// Newest first. "path" is the end of the beat's BeatStars address.
const BEATS = [
  { title: 'Mixtape', time: '02:34', bpm: 149, like: ['Chief Keef', 'Lil Baby'], path: 'mixtape-26830363' },
  { title: 'Vibin Out', time: '01:28', bpm: 130, like: ['MC GW', 'Brazilian phonk'], path: 'vibin-out-26668929' },
  { title: 'A Little Closer', time: '04:09', bpm: 114, like: ['Mac Miller', 'The Neighborhood'], path: 'a-little-closer-26632874' },
  { title: 'Let You Go', time: '02:40', bpm: 144, like: ['Central Cee'], path: 'let-you-go-26632864' },
  { title: 'Easy On Me', time: '02:36', bpm: 135, like: ['Young Dolph', 'Moneybagg Yo'], path: 'easy-on-me-26632792' },
  { title: 'Fantastic', time: '02:36', bpm: 160, like: ['Lil Tony', 'Wavy'], path: 'fantastic-26632790' },
  { title: 'Illusions', time: '04:03', bpm: 142, like: ['Drake'], path: 'illusions-26632783' },
  { title: 'Lightday', time: '02:04', bpm: 200, like: ['Babyface Ray', 'Detroit'], path: 'lightday-26632778' },
  { title: 'Make Me Nervous', time: '02:26', bpm: 132, like: ['Chief Keef', 'Glo'], path: 'make-me-nervous-26632729' },
  { title: 'Dont Gaf', time: '03:12', bpm: 124, like: ['Mac Miller', 'A$AP Rocky'], path: 'dont-gaf-26632769' },
  { title: 'Dollabetic', time: '03:00', bpm: 160, like: ['NBA YoungBoy'], path: 'dollabetic-26632766' },
  { title: 'Clifford', time: '03:04', bpm: 167, like: ['Wizz Havinn', 'Florida'], path: 'clifford-26632760' },
  { title: 'Mami Chula', time: '02:20', bpm: 205, like: ['Myke Towers', 'Reggaeton'], path: 'mami-chula-26632753' },
  { title: 'Chris B', time: '02:36', bpm: 184, like: ['Chris Brown'], path: 'chris-b-26632750' },
  { title: 'Deadly Paradise', time: '03:00', bpm: 170, like: ['NBA YoungBoy', 'Baton Rouge'], path: 'deadly-paradise-26632747' },
  { title: 'Funky', time: '01:52', bpm: 208, like: ['Shoreline Mafia', 'OhGeesy'], path: 'funky-26632745' },
  { title: 'Did It Mane', time: '03:03', bpm: 160, like: ['NBA YoungBoy'], path: 'did-it-mane-26632743' },
  { title: "Could've Been Real", time: '03:42', bpm: 133, like: ['Hyperpop', 'Uzi'], path: 'could-ve-been-real-26632740' },
  { title: 'Now I Know Why', time: '03:15', bpm: 118, like: ['RnB', 'Drake'], path: 'now-i-know-why-26632730' },
  { title: 'Know You Like That', time: '02:53', bpm: 122, like: ['Jack Harlow', 'Uptempo'], path: 'know-you-like-that-26509080' },
];

// "spotify" is the code at the end of the song's Spotify link.
const RECORDS = [
  { title: 'To Be Honest', artist: 'Lil Durk', album: 'The Voice', year: 2020, spotify: '2DQGE7HodC2dCo8ro4ld9x' },
  { title: 'In 4', artist: 'NoCap', album: 'The Hood Dictionary', year: 2019, spotify: '2J7SPgteBh4w6nmEZV4W6H' },
  { title: 'Networth', artist: 'Shordie Shordie, Murda Beatz', album: 'Memory Lane', year: 2021, spotify: '18ZVtN5ZfJKzgvDqbn7NjV' },
  { title: "Death Ain't Easy", artist: 'Lil Durk', album: 'The Voice', year: 2020, spotify: '4d6NmHDQ64zEbzSAnr844z' },
  { title: 'When We Shoot', artist: 'Lil Durk', album: "Just Cause Y'all Waited 2", year: 2020, spotify: '07DsPAOXMabZ08EmaTr31C' },
];

const KITS = [
  { name: 'Young Cutta (Shows The Screen) Kit', price: '$15', path: 'young-cutta-shows-the-screen-kit-112288' },
  { name: 'Compilation Kit [Young Cutta]', price: '$35', path: 'compilation-kit-young-cutta--87830' },
  { name: 'Young Cutta Essentials Drum Kit', price: '$20', path: 'young-cutta-essentials-drum-kit-74465' },
  { name: 'Element Drum Kit', price: '$20', path: 'element-drum-kit-41801' },
];
