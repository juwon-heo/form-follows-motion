// Lab members. Photos live in public/media/people/.
// `pi` is shown alone in the top row; `members` fill the grid below (4 places).

export const pi = {
  name: 'Sangwon Lee',
  nameKo: '이상원',
  role: 'Professor, Department of Integrated Design, Yonsei University',
  photo: 'media/people/sangwon-lee.jpg',
  email: 'sangwon.lee@yonsei.ac.kr',
  interests: [
    'Design Science: quantification of design rules',
    'Design & AI: LLM, GAN, RL for design',
    'Design in new media: AR/VR',
  ],
  roles: [
    'Assistant, Associate & Full Professor, Dept. of Integrated Design, Yonsei University (2011–present)',
    'Executive Board Member, International Association of Societies of Design Research, IASDR (2026–present)',
    'Vice President, Korea Society of Design Science (2026–present)',
    'Managing Director, Archives of Design Research (2022–present)',
    'Senior Software Engineer, Intel Corporation, Hillsboro, OR (2007–2011)',
  ],
  education: [
    'Ph.D. in Computer Science, Northwestern University (2007)',
    'M.S. in Computational Design, Carnegie Mellon University (2003)',
    'B.S. in Architecture, Seoul National University (1999)',
  ],
};

export const members: { name: string; role: string; photo?: string }[] = [
  { name: 'Name', role: 'PhD Student' },
  { name: 'Name', role: 'PhD Student' },
  { name: 'Name', role: 'MS Student' },
  { name: 'Name', role: 'MS Student' },
];
