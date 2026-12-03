export const profile = {
  name: 'Sherif Ayo',
  tagline: 'Building web and mobile apps with React & Flutter',
  intro:
    'I build web and mobile apps with React and Flutter, and I am growing my skills one project at a time.',
  github: 'https://github.com/S-Ayo1',
  email: 'sherifafolabi04@gmail.com',
  phone: '+234 708 542 6523',
  linkedin: 'https://www.linkedin.com/in/sherif-afolabi-59ab01452',
  photo: '',
  about: [
    'I\'m a software developer building web and mobile apps with React and Flutter. I came back to coding with a clear goal which is to grow from a beginner into an experienced developer by building real projects, one step at a time.',
    'I\'ve built a movie discovery site that pulls live data from the TMDB API, a full furniture website and matching mobile app for a business, and a login and signup system that works across both a Flutter app and a React site on the same Firebase backend. An account created on the website can log in on the phone app, and the other way round.',
    'I care about how things look as well as how they work. I enjoy turning a reference image into a clean interface, from glass style sign up pages to polished dashboards, and I like adding the details that make a product feel finished, such as friendly error messages, toast notifications, image galleries and video sections. I learn by building, shipping and improving, and every project on this site is on GitHub, and my web projects are live.',
  ],
  
}

export const skills = [
  { name: 'React', type: 'Web' },
  { name: 'JavaScript', type: 'Language' },
  { name: 'HTML & CSS', type: 'Web' },
  { name: 'Flutter', type: 'Mobile' },
  { name: 'Dart', type: 'Language' },
  { name: 'Git & GitHub', type: 'Tools' },
]

export const projects = [
   {
    title: 'Rayan Furniture website',
    description:
      'A responsive furniture catalog website where visitors browse by category, view photos, prices and details, and order through WhatsApp.',
    tech: ['React', 'Vite', 'React Router', 'CSS'],
    github: 'https://github.com/S-Ayo1/rayan-furniture',
    live: 'https://rayan-furniture-web.vercel.app/',
  },
  {
    title: 'Auth App',
    description:
      'A Flutter app with sign up, login, a dashboard and an editable profile, using Firebase Authentication and Cloud Firestore. It shares a Firebase project with a React web version.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Provider'],
    github: 'https://github.com/S-Ayo1/auth_app',
  },
  {
    title: 'Auth Web',
    description:
      'A React web app with sign up, login, a profile dashboard and edit profile, built with Firebase. It shares accounts and data with the Auth App.',
    tech: ['React', 'Firebase', 'Firestore', 'React Router'],
    github: 'https://github.com/S-Ayo1/auth-web',
    live: 'https://auth-web-ecru.vercel.app',
  },
  {
    title: 'Rayan Furniture App',
    description:
      'A Flutter mobile app for browsing the Rayan Furniture catalogue, with photo galleries, in-app videos and WhatsApp ordering.',
    tech: ['Flutter', 'Dart'],
    github: 'https://github.com/S-Ayo1/rayan_furniture_app',
  },
  {
    title: 'Flixbox Web',
    description:
      'A movie discovery website built with React and the TMDB API. Browse trending, top rated and upcoming movies, view details and watch trailers.',
    tech: ['React', 'React Router', 'TMDB API', 'CSS'],
    github: 'https://github.com/S-Ayo1/flixbox-web',
    live: 'https://flixbox-web-ebon.vercel.app',
  },
  {
    title: 'Flixbox App',
    description:
      'A Flutter movie app powered by the TMDB API, with search, favorites, trailers and cast details.',
    tech: ['Flutter', 'Dart', 'TMDB API'],
    github: 'https://github.com/S-Ayo1/flixbox',
  },
  {
    title: 'Expense Tracker',
    description:
      'A Flutter expense tracking app with charts and filters to help you understand your spending.',
    tech: ['Flutter', 'Dart'],
    github: 'https://github.com/S-Ayo1/expense-tracker',
  },
]