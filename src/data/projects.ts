// Dados que não mudam com o idioma. Título e resumo ficam em src/messages/*.json.
export type Category = 'web' | 'ai' | 'mobile';

export type Project = {
  id: string;
  categories: Category[];
  tech: string[];
  repo?: string;
  live?: string;
  images?: string[];
};

const main = 'https://github.com/LPeter-nm';
const second = 'https://github.com/LPeter-nm2502';
const shots = (folder: string, files: string[]) => files.map((f) => `/images/${folder}/${f}`);

export const projects: Project[] = [
  {
    id: 'imperium',
    categories: ['web', 'ai'],
    tech: ['Next.js', 'Supabase', 'Telegram', 'Groq'],
    images: shots('imperium', ['painel.jpg', 'movimentacoes.jpg', 'simulador.jpg', 'login.jpg']),
  },
  {
    id: 'ifreserve',
    categories: ['web'],
    tech: ['Next.js', 'NestJS', 'Google Cloud'],
    repo: `${main}/front-end-ifreserve`,
    images: shots('ifreserve', [
      'login.png',
      'register_student.png',
      'page_Initial.png',
      'page_Initial_Month.png',
      'page_Request_Reserve.png',
      'page_reserves.png',
      'details_Reserve.png',
    ]),
  },
  {
    id: 'contai',
    categories: ['web', 'ai'],
    tech: ['Node.js', 'Express', 'Groq', 'PostgreSQL'],
    repo: `${second}/contAI_trabalho_martins`,
  },
  {
    id: 'animanga',
    categories: ['ai'],
    tech: ['Python', 'Streamlit', 'AniList API'],
    repo: `${second}/Dashboard_AniManga_Themes`,
    live: 'https://dashboardanimangathemes-fbspdouxfje8aaicrdashf.streamlit.app/',
    images: shots('animanga', ['capa.jpg', 'painel.jpg', 'graficos.jpg']),
  },
  {
    id: 'anyrecipe',
    categories: ['web'],
    tech: ['NestJS', 'Next.js', 'Docker'],
    repo: `${main}/recipe-back-end`,
    images: shots('anyrecipe', [
      'home_Recipe.jpeg',
      'login_Recipe.jpeg',
      'create_Recipe.jpeg',
      'detail_Recipe.jpeg',
    ]),
  },
  {
    id: 'recipemobile',
    categories: ['mobile'],
    tech: ['React Native', 'Expo Router', 'DummyJSON API'],
    repo: `${main}/recipe_mobile`,
    images: shots('mobileproject', [
      'home_Recipe_DummyJson.png',
      'pageInitial_Recipe_DummyJson.png',
      'details_Recipe_DummyJson.png',
      'about_Recipe_DummyJson.png',
    ]),
  },
  {
    id: 'workout',
    categories: ['mobile'],
    tech: ['React Native', 'Expo', 'Supabase'],
    repo: `${main}/manus_workout_app`,
  },
  {
    id: 'courts',
    categories: ['web'],
    tech: ['Python', 'FastAPI', 'PostgreSQL'],
    repo: `${second}/reservas_quadras`,
  },
  {
    id: 'ecommerce',
    categories: ['web'],
    tech: ['React', 'NestJS', 'PostgreSQL', 'Cloudinary'],
    repo: 'https://github.com/DeveloperCommunitty/E-commerce-back-end',
  },
  {
    id: 'sales',
    categories: ['web'],
    tech: ['Next.js', 'Supabase', 'RLS'],
  },
  {
    id: 'assignments',
    categories: ['web'],
    tech: ['AdonisJS', 'TypeScript', 'Docker'],
    repo: `${main}/api_entrega_trabalhos`,
  },
  {
    id: 'animerank',
    categories: ['ai'],
    tech: ['Python', 'Streamlit', 'Plotly'],
    repo: `${second}/Primeiro_contato_com_streamlit`,
  },
];

// Sistemas sob medida: sem link nem dado de cliente. As telas usam só dados fictícios.
export const customSystems = [
  { id: 'recurrences', tech: ['Supabase', 'PostgreSQL', 'Telegram', 'Power BI'], images: shots('reincidencias', ['acompanhamento.jpg', 'detalhes.jpg']) },
  { id: 'audit', tech: ['React', 'TypeScript', 'Dexie'], images: shots('auditoria', ['equipes.jpg', 'os.jpg']) },
  { id: 'meters', tech: ['React', 'Supabase', 'Power BI'], images: shots('medidores', ['painel.jpg', 'graficos.jpg', 'lista.jpg']) },
  { id: 'motorcycles', tech: ['React', 'Vite', 'Supabase'], images: shots('motos', ['lista.jpg', 'busca.jpg', 'colaboradores.jpg']) },
  { id: 'uniforms', tech: ['Next.js', 'Supabase'], images: shots('costuras', ['lista.jpg', 'detalhes.jpg']) },
  { id: 'surgeries', tech: ['Next.js', 'Supabase'] },
];

export const skills = {
  front: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'React Native', 'Tailwind CSS', 'WordPress'],
  back: ['Node.js', 'NestJS', 'Express', 'AdonisJS', 'Python', 'FastAPI', 'Prisma', 'Swagger'],
  data: ['PostgreSQL', 'Supabase', 'MongoDB', 'Power BI', 'Streamlit', 'Pandas'],
  tools: ['Git', 'Docker', 'Vercel', 'Google Cloud', 'Cloudinary', 'Figma', 'Trello', 'Insomnia'],
};
