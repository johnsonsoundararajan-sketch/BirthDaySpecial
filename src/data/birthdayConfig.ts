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
  image: string;
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}assets/aistudio/${path}`;

export const birthdayConfig = {
  recipientName: "Jensi",
  websiteTitle: "A Magical Birthday Journey for Jensi",
  mainGreeting: "Happy Birthday, Jensi",
  subtitle: "Today, the universe has created a little extra magic just for you.",

  letterContent: `Hiii Jensi !!!,

Happy Birthday!

Today is all about celebrating you and the wonderful person you are.

May your life always be filled with happiness, laughter, beautiful surprises, and endless opportunities.

May every dream you carry find its way into reality.

May your journey be as beautiful as a Japanese spring, as peaceful as a quiet evening under cherry blossoms, and as magical as your favourite anime story.

Never stop smiling, dreaming, and being the wonderful person you are.

Wishing you a lifetime of happiness and unforgettable adventures.

Happy Birthday, Jensi! 🌸

~ For Jensi 🌸`,

  chapters: [
    {
      id: '01',
      number: 'Chapter 01',
      title: 'School Life',
      description: 'The sweet beginnings of friendship, laughter, and unforgettable classroom memories.',
      date: 'Early Days',
      image: publicAsset('SchoolLife_89381ea7.png')
    },
    {
      id: '02',
      number: 'Chapter 02',
      title: 'College Life',
      description: 'Chasing dreams, campus adventures, and bonds that last a lifetime.',
      date: 'Golden Years',
      image: publicAsset('College_life_59ef8ba6.png')
    },
    {
      id: '03',
      number: 'Chapter 03',
      title: 'Work Life',
      description: 'Stepping into new challenges with grace, passion, and incredible achievements.',
      date: 'Professional Journey',
      image: publicAsset('Office_Life_14368281.png')
    },
    {
      id: '04',
      number: 'Chapter 04',
      title: 'On Going',
      description: 'The best adventure is still unfolding. Every single day brings new magic!',
      date: 'Present & Beyond',
      image: publicAsset('OnGoing_27273ad3.png')
    }
  ] as Chapter[],

  adventures: [
    {
      id: '1',
      title: 'Sakura Street Stroll',
      image: publicAsset('Gemini_Generated_Image_347lim347lim347l_72cd58a4.png')
    },
    {
      id: '2',
      title: 'Summer Breeze Sarong',
      image: publicAsset('Gemini_Generated_Image_vrvsytvrvsytvrvs_32f1cc88.png')
    },
    {
      id: '3',
      title: 'Grand Line Voyager',
      image: publicAsset('Gemini_Generated_Image_c6huvlc6huvlc6hu_df046b62.png')
    },
    {
      id: '4',
      title: 'Peaceful Shrine Maiden',
      image: publicAsset('Gemini_Generated_Image_g9gyyfg9gyyfg9gy_33d1904e.png')
    },
    {
      id: '5',
      title: 'Striped Tee & Crocs',
      image: publicAsset('Gemini_Generated_Image_sshfhmsshfhmsshf_31952edb.png')
    },
    {
      id: '7',
      title: 'Academy Sailor Uniform',
      image: publicAsset('Gemini_Generated_Image_gm35jxgm35jxgm35_a30ca806.png')
    },
    {
      id: '8',
      title: 'Stella Star Elite Dress',
      image: publicAsset('Gemini_Generated_Image_6ikuv96ikuv96iku_745cc0cf.png')
    },
    {
      id: '9',
      title: 'Zero Two Elite Cadet',
      image: publicAsset('Gemini_Generated_Image_zcz6rfzcz6rfzcz6_e399c3fc.png')
    },
    {
      id: '10',
      title: 'Cozy Orange Zip Hoodie',
      image: publicAsset('Gemini_Generated_Image_e9udnxe9udnxe9ud_25a084d9.png')
    },
    {
      id: '11',
      title: 'Teal Hoodie & Tie',
      image: publicAsset('Gemini_Generated_Image_krjiqxkrjiqxkrji_041a9d34.png')
    },
    {
      id: '12',
      title: 'Ronin Samurai Kimono',
      image: publicAsset('Gemini_Generated_Image_lg9gk7lg9gk7lg9g_0ecc5600.png')
    },
    {
      id: '13',
      title: 'Butterfly Hashira Haori',
      image: publicAsset('Gemini_Generated_Image_a4vztra4vztra4vz_9d79a0a3.png')
    },
    {
      id: '14',
      title: 'Hidden Leaf Ninja',
      image: publicAsset('Gemini_Generated_Image_ncb9hyncb9hyncb9_93a85cba.png')
    },
    {
      id: '15',
      title: 'Love Hashira Uniform',
      image: publicAsset('Gemini_Generated_Image_bwromwbwromwbwro_177f7b76.png')
    },
    {
      id: '16',
      title: 'Leaf Village Track Jacket',
      image: publicAsset('Gemini_Generated_Image_o1bo14o1bo14o1bo_2a5cf46f.png')
    }
  ] as Adventure[],

  finalSurpriseMessage: "Jensi, you are the main character of your own beautiful story. May this new chapter be your happiest one yet! Happy Birthday! 🌸"
};
