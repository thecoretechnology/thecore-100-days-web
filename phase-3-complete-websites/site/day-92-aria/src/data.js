export const asset=name=>`${import.meta.env.BASE_URL}assets/${name}`;

export const photos={
  table:asset('home-venue.jpg'), chairs:asset('home-chairs.jpg'), dance:asset('home-dance.jpg'), candles:asset('home-table.jpg'), venue:asset('home-candles.jpg'),
  storyCity:asset('story-city.jpg'), storyHeart:asset('story-heart.jpg'), storyHands:asset('story-hands.jpg'), travelVenue:asset('travel-venue.jpg'), galleryHero:asset('gallery-hero.jpg')
};

export const gallery=Array.from({length:9},(_,index)=>asset(`gallery-${index+1}.jpg`));

export const moments=[
  {day:'Friday',title:'Welcome dinner',copy:'A relaxed candlelit meal for everyone who has arrived early.',image:photos.candles},
  {day:'Saturday',title:'The wedding',copy:'Vows at dusk, then dinner, toasts and a very full dance floor.',image:photos.chairs},
  {day:'Sunday',title:'Farewell brunch',copy:'One last coffee together, and a chance to hear the best stories.',image:photos.dance}
];

export const weekend=[
  {label:'FRIDAY 11 JUNE',title:'Arrive and unwind',events:[['6:00 PM','Welcome drinks','Come as you are and say hello.'],['7:30 PM','Welcome dinner','A relaxed candlelit meal for everyone who has arrived early.']]},
  {label:'SATURDAY 12 JUNE',title:'The wedding',events:[['3:15 PM','Please be seated','There are no bad seats, but the front row cries the most.'],['3:30 PM','Ceremony','About thirty minutes of vows and happy tears.'],['5:00 PM','Drinks at dusk','Golden hour, cold glasses and time to meet everyone.'],['7:00 PM','Dinner and speeches','A long table and a few short speeches.'],['9:00 PM','Dancing','Music until late. Comfortable shoes are welcome.']]},
  {label:'SUNDAY 13 JUNE',title:'One last coffee',events:[['10:30 AM','Farewell brunch','Drop in whenever you wake up and hear the best stories.']]}
];
