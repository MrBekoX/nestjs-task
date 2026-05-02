import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type SeedCharacter = {
  name: string;
  image: string;
  status: 'ALIVE' | 'DEAD' | 'UNKNOWN';
  gender: 'MALE' | 'FEMALE' | 'UNKNOWN';
  description: string;
};

const characters: SeedCharacter[] = [
  {
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'A genius scientist whose alcoholism and reckless, nihilistic behavior are a source of concern for his family.',
  },
  {
    name: 'Morty Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'Ricks anxious teenage grandson who is dragged on dangerous interdimensional adventures.',
  },
  {
    name: 'Summer Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    status: 'ALIVE',
    gender: 'FEMALE',
    description:
      'Ricks teenage granddaughter and Mortys older sister, ambitious and self-conscious.',
  },
  {
    name: 'Beth Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    status: 'ALIVE',
    gender: 'FEMALE',
    description:
      'A horse surgeon and Ricks daughter, intelligent yet conflicted about her family.',
  },
  {
    name: 'Jerry Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'Beths insecure husband, often the butt of Ricks jokes, but loves his family deeply.',
  },
  {
    name: 'Abradolf Lincler',
    image: 'https://rickandmortyapi.com/api/character/avatar/7.jpeg',
    status: 'UNKNOWN',
    gender: 'MALE',
    description:
      'A genetic experiment fusing Abraham Lincoln and Adolf Hitler, conflicted in ideology.',
  },
  {
    name: 'Birdperson',
    image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
    status: 'DEAD',
    gender: 'MALE',
    description:
      'Ricks longtime best friend and a member of an alien bird species, killed by Tammy.',
  },
  {
    name: 'Tammy Guetermann',
    image: 'https://rickandmortyapi.com/api/character/avatar/331.jpeg',
    status: 'ALIVE',
    gender: 'FEMALE',
    description:
      'Summers high school friend revealed to be a deep-cover Galactic Federation agent.',
  },
  {
    name: 'Squanchy',
    image: 'https://rickandmortyapi.com/api/character/avatar/333.jpeg',
    status: 'UNKNOWN',
    gender: 'MALE',
    description:
      'A small cat-like alien and one of Ricks oldest friends from his old gang.',
  },
  {
    name: 'Mr. Poopybutthole',
    image: 'https://rickandmortyapi.com/api/character/avatar/244.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'A long-time family friend implanted into the Smith familys memory by a parasite.',
  },
  {
    name: 'Unity',
    image: 'https://rickandmortyapi.com/api/character/avatar/356.jpeg',
    status: 'UNKNOWN',
    gender: 'FEMALE',
    description:
      'A hive-mind species that can assimilate entire planets, briefly Ricks lover.',
  },
  {
    name: 'Evil Morty',
    image: 'https://rickandmortyapi.com/api/character/avatar/118.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'A calculating alternate Morty who rose to become the President of the Citadel.',
  },
  {
    name: 'Mr. Meeseeks',
    image: 'https://rickandmortyapi.com/api/character/avatar/242.jpeg',
    status: 'DEAD',
    gender: 'MALE',
    description:
      'A blue creature summoned to fulfill a single task, after which it ceases to exist.',
  },
  {
    name: 'King Jellybean',
    image: 'https://rickandmortyapi.com/api/character/avatar/178.jpeg',
    status: 'DEAD',
    gender: 'MALE',
    description:
      'A monstrous jellybean monarch from a fantasy dimension; killed by Rick.',
  },
  {
    name: 'Krombopulos Michael',
    image: 'https://rickandmortyapi.com/api/character/avatar/207.jpeg',
    status: 'DEAD',
    gender: 'MALE',
    description:
      'A cheerful intergalactic assassin who absolutely loves his job, killed by Rick.',
  },
  {
    name: 'Ants in my Eyes Johnson',
    image: 'https://rickandmortyapi.com/api/character/avatar/27.jpeg',
    status: 'UNKNOWN',
    gender: 'MALE',
    description:
      'An interdimensional cable host who literally has ants in his eyes and cannot see.',
  },
  {
    name: 'Arthricia',
    image: 'https://rickandmortyapi.com/api/character/avatar/30.jpeg',
    status: 'ALIVE',
    gender: 'FEMALE',
    description:
      'A cat-person from the Purge planet who joined Rick and Morty after a violent night.',
  },
  {
    name: 'Supernova',
    image: 'https://rickandmortyapi.com/api/character/avatar/305.jpeg',
    status: 'ALIVE',
    gender: 'FEMALE',
    description:
      'A founding member of the Vindicators superhero team, briefly involved with Rick.',
  },
  {
    name: 'Million Ants',
    image: 'https://rickandmortyapi.com/api/character/avatar/271.jpeg',
    status: 'DEAD',
    gender: 'UNKNOWN',
    description:
      'A Vindicators superhero composed of literally a million ants, killed in a trap.',
  },
  {
    name: 'Noob-Noob',
    image: 'https://rickandmortyapi.com/api/character/avatar/278.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'A diminutive yellow Vindicator constantly mocked but ultimately appreciated by Rick.',
  },
  {
    name: 'Snuffles (Snowball)',
    image: 'https://rickandmortyapi.com/api/character/avatar/315.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'The Smith familys dog who became a hyper-intelligent overlord after Rick boosted him.',
  },
  {
    name: 'Scary Terry',
    image: 'https://rickandmortyapi.com/api/character/avatar/297.jpeg',
    status: 'ALIVE',
    gender: 'MALE',
    description:
      'A Freddy Krueger pastiche living in a dream dimension, surprisingly tender father.',
  },
];

async function main() {
  console.log('Resetting Character table...');
  await prisma.character.deleteMany();

  console.log(`Seeding ${characters.length} characters...`);
  for (const c of characters) {
    await prisma.character.create({ data: c });
  }
  console.log('Done.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
