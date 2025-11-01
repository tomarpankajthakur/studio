import type { User, Post, Story, SuggestedProfile } from './types';

export const users: User[] = [
  {
    id: 'u1',
    name: 'Alex Johnson',
    handle: 'alexj',
    avatar: 'https://picsum.photos/seed/user1/100/100',
    bio: 'Frontend Developer | React & Next.js enthusiast | Coffee addict ☕️',
    skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'Node.js'],
    interests: ['Web Development', 'UI/UX Design', 'Hiking', 'Photography'],
  },
  {
    id: 'u2',
    name: 'Maria Garcia',
    handle: 'mariag',
    avatar: 'https://picsum.photos/seed/user2/100/100',
    bio: 'UX Designer creating intuitive and beautiful user experiences.',
    skills: ['Figma', 'User Research', 'Prototyping', 'Wireframing'],
    interests: ['Minimalism', 'Pottery', 'Traveling'],
  },
  {
    id: 'u3',
    name: 'James Smith',
    handle: 'jamess',
    avatar: 'https://picsum.photos/seed/user3/100/100',
    bio: 'Product Manager driving innovation. Love building products people love.',
    skills: ['Product Strategy', 'Agile Methodologies', 'Roadmap Planning'],
    interests: ['Tech Gadgets', 'Startups', 'Marathon Running'],
  },
  {
    id: 'u4',
    name: 'Priya Patel',
    handle: 'priyap',
    avatar: 'https://picsum.photos/seed/user4/100/100',
    bio: 'Data Scientist turning data into stories.',
    skills: ['Python', 'Machine Learning', 'Data Visualization', 'SQL'],
    interests: ['AI Ethics', 'Baking', 'Classical Music'],
  },
  {
    id: 'u5',
    name: 'Chen Wei',
    handle: 'chenw',
    avatar: 'https://picsum.photos/seed/user5/100/100',
    bio: 'Marketing Lead passionate about brand growth and digital strategy.',
    skills: ['SEO', 'Content Marketing', 'Social Media Strategy'],
    interests: ['Digital Nomading', 'Yoga', 'Podcasts'],
  },
];

export const currentUser = users[0];

export const stories: Story[] = [
  {
    id: 's1',
    user: users[1],
    imageUrl: 'https://picsum.photos/seed/story1/400/700',
    imageHint: 'beach sunset',
    timestamp: '2h ago',
  },
  {
    id: 's2',
    user: users[2],
    imageUrl: 'https://picsum.photos/seed/story2/400/700',
    imageHint: 'concert crowd',
    timestamp: '5h ago',
  },
  {
    id: 's3',
    user: users[3],
    imageUrl: 'https://picsum.photos/seed/story3/400/700',
    imageHint: 'mountain hiking',
    timestamp: '8h ago',
  },
  {
    id: 's4',
    user: users[4],
    imageUrl: 'https://picsum.photos/seed/story4/400/700',
    imageHint: 'street art',
    timestamp: '11h ago',
  },
  {
    id: 's5',
    user: users[0],
    imageUrl: 'https://picsum.photos/seed/story5/400/700',
    imageHint: 'pet cat',
    timestamp: '14h ago',
  },
  {
    id: 's6',
    user: users[2],
    imageUrl: 'https://picsum.photos/seed/story6/400/700',
    imageHint: 'coffee art',
    timestamp: '1d ago',
  },
];

export const posts: Post[] = [
  {
    id: 'p1',
    author: users[2],
    content: "Just launched a new feature for our project management tool! It's been a marathon, but seeing it live is incredibly rewarding. Big thanks to the entire team for their hard work and dedication. #productlaunch #tech #teamwork",
    image: 'https://picsum.photos/seed/post3/600/500',
    imageHint: 'work laptop',
    timestamp: '3h ago',
    likes: 128,
    comments: [
      { id: 'c1', user: users[0], content: 'Congratulations, James! Looks amazing.', timestamp: '3h ago' },
      { id: 'c2', user: users[1], content: 'Awesome work! Can’t wait to try it out.', timestamp: '2h ago' },
    ],
    type: 'professional',
  },
  {
    id: 'p2',
    author: users[1],
    content: "Golden hour in the city that never sleeps. There's something magical about this light. ✨",
    image: 'https://picsum.photos/seed/post1/600/400',
    imageHint: 'cityscape dusk',
    timestamp: '1d ago',
    likes: 256,
    comments: [],
    type: 'social',
  },
  {
    id: 'p3',
    author: users[0],
    content: "Excited to share that I'll be speaking at the Global Web Conference next month! My talk is on 'The Future of State Management in Micro-Frontends'. It's an honor to be part of such a great lineup of speakers. Let me know if you'll be there! #webdevelopment #react #conference",
    timestamp: '2d ago',
    likes: 302,
    comments: [
        { id: 'c3', user: users[3], content: 'That is fantastic news! Well deserved.', timestamp: '2d ago' },
    ],
    type: 'professional',
  },
  {
    id: 'p4',
    author: users[4],
    content: 'Weekend vibes: good food and great company. 🍝',
    image: 'https://picsum.photos/seed/post2/600/700',
    imageHint: 'food pasta',
    timestamp: '3d ago',
    likes: 98,
    comments: [],
    type: 'social',
  },
];

export const suggestedProfiles: SuggestedProfile[] = users.filter(u => u.id !== currentUser.id).map(user => ({
    profileId: user.id,
    name: user.name,
    handle: user.handle,
    avatar: user.avatar,
    reason: 'Shares similar interests in technology and design.'
}));
