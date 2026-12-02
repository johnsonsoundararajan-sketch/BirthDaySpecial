export interface Chapter {
  id: string;
  number: string;
  title: string;
  description: string;
  date?: string;
  image: string;
}

export interface Adventure {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string;
}

export const birthdayConfig = {
  recipientName: "Jensi",
  websiteTitle: "A Magical Birthday Journey for Jensi",
  mainGreeting: "Happy Birthday, Jensi!",
  subtitle: "Today, the universe has created a little extra magic just for you.",

  letterContent: `Dear Jensi,

Happy Birthday!

Today is all about celebrating you and the wonderful person you are.

May your life always be filled with happiness, laughter, beautiful surprises, and endless opportunities.

May every dream you carry find its way into reality.

May your journey be as beautiful as a Japanese spring, as peaceful as a quiet evening under cherry blossoms, and as magical as your favourite anime story.

Never stop smiling, dreaming, and being the wonderful person you are.

Wishing you a lifetime of happiness and unforgettable adventures.

Happy Birthday, Jensi! 🌸`,

  chapters: [
    {
      id: '01',
      number: 'Chapter 01',
      title: 'The Beginning of Magic',
      description: 'Every great anime story starts with a spark of wonder. On this day, a truly remarkable soul entered the world to bring joy and light to everyone around her.',
      date: 'Spring Blossom',
      image: '/src/assets/images/anime_story_arc_1796242048249.jpg'
    },
    {
      id: '02',
      number: 'Chapter 02',
      title: 'Beautiful Memories',
      description: 'Like petals dancing on a gentle breeze, every shared smile, kind word, and unforgettable laugh creates a tapestry of timeless moments.',
      date: 'Golden Hour',
      image: '/src/assets/images/anime_sakura_hero_1796242047273.jpg'
    },
    {
      id: '03',
      number: 'Chapter 03',
      title: 'Little Adventures',
      description: 'Exploring new horizons with courage and curiosity. Every journey is made brighter by your vibrant spirit and infectious enthusiasm.',
      date: 'Endless Skies',
      image: '/src/assets/images/anime_kyoto_walk_1796242048403.jpg'
    },
    {
      id: '04',
      number: 'Chapter 04',
      title: 'Endless Laughter',
      description: 'Finding joy in the simplest things and sharing warmth with friends and family. Your laughter is like music that heals the soul.',
      date: 'Twilight Glow',
      image: '/src/assets/images/anime_main_character_1796242048119.jpg'
    }
  ] as Chapter[],

  adventures: [
    {
      id: '1',
      title: 'Sakura Dreams',
      description: 'A peaceful stroll beneath endless blooming cherry blossoms in spring.',
      image: '/src/assets/images/anime_sakura_hero_1796242047273.jpg',
      details: 'Walking under a canopy of pink petals where time slows down and every breath feels light and magical.'
    },
    {
      id: '2',
      title: 'A Walk Through Kyoto',
      description: 'Discovering traditional wooden pathways and glowing paper lanterns at twilight.',
      image: '/src/assets/images/anime_kyoto_walk_1796242048403.jpg',
      details: 'Immersed in timeless architecture, gentle river reflections, and the soft hum of evening cicadas.'
    },
    {
      id: '3',
      title: 'Under the Starry Sky',
      description: 'Stargazing on a warm summer evening with a constellation of dreams above.',
      image: '/src/assets/images/anime_main_character_1796242048119.jpg',
      details: 'Making wishes upon shooting stars and whispering hopes for the wonderful year ahead.'
    },
    {
      id: '4',
      title: 'The Magical Lantern Festival',
      description: 'Releasing glowing paper lanterns into the night sky carrying heartfelt wishes.',
      image: '/src/assets/images/anime_story_arc_1796242048249.jpg',
      details: 'Watching hundreds of flickering lights ascend towards the milky way, symbolizing dreams taking flight.'
    },
    {
      id: '5',
      title: 'A Journey Beyond the Clouds',
      description: 'Soaring high above emerald mountains into a realm of limitless potential.',
      image: '/src/assets/images/anime_sakura_hero_1796242047273.jpg',
      details: 'Embracing adventure with an open heart and the fearless confidence of a true main character.'
    },
    {
      id: '6',
      title: 'The Next Beautiful Chapter',
      description: 'Turning the page to a brand new year filled with joy, success, and love.',
      image: '/src/assets/images/anime_gift_box_1796242048048.jpg',
      details: 'The adventure has only just begun. Here is to making this year your absolute masterpiece!'
    }
  ] as Adventure[],

  finalSurpriseMessage: "Jensi, you are the main character of your own beautiful story. May this new chapter be your happiest one yet! Happy Birthday! 🌸"
};
