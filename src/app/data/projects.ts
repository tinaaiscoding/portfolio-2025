export type ProjectImageType = {
  src: string;
  width: string;
  alt: string;
};

export type ProjectType = {
  title: string;
  slug: string;
  metaDescription: string;
  skills: string[];
  images: ProjectImageType[];
  description: string;
  bgColor: string;
  textColor: string;
  featured: boolean;
};

export const projects: ProjectType[] = [
  {
    title: 'Suspendisse eu',
    slug: 'project-1',
    metaDescription:
      'Integer nec ornare sapien, at dignissim leo. Etiam nulla arcu, luctus vel commodo at, consectetur vitae neque. Aenean vulputate tellus.',
    skills: ['Web Development', 'Webflow'],
    images: [
      {
        src: '/images/project-1-1.jpg',
        width: '1440px',
        alt: 'Project 1 image 1',
      },
      {
        src: '/images/project-1-2.jpg',
        width: '500px',
        alt: 'Project 1 image 2',
      },
      {
        src: '/images/project-1-3.jpg',
        width: '700px',
        alt: 'Project 1 image 3',
      },
      {
        src: '/images/project-1-4.jpg',
        width: '1440px',
        alt: 'Project 1 image 4',
      },
      {
        src: '/images/project-1-5.jpg',
        width: '700px',
        alt: 'Project 1 image 5',
      },
    ],
    description: `Pellentesque non pulvinar dui. Donec consequat varius nulla non consequat. In vestibulum gravida lobortis. Aliquam eu malesuada mi.`,
    bgColor: '#0b1d26',
    textColor: 'var(--color--light)',
    featured: true,
  },
  {
    title: 'Aliquam vestibulum',
    slug: 'project-2',
    metaDescription:
      'Cras volutpat nec lectus eu tincidunt. Suspendisse eu magna tempus eros suscipit bibendum. Ut laoreet urna at tortor tincidunt, sed. ',
    skills: ['React', 'Web Development', 'Web Design'],
    images: [
      {
        src: '/images/project-4-1.jpg',
        width: '1600px',
        alt: 'Project 4 image 1',
      },
      {
        src: '/images/project-4-2.jpg',
        width: '1600px',
        alt: 'Project 4 image 2',
      },
      {
        src: '/images/project-4-3.jpg',
        width: '1600px',
        alt: 'Project 4 image 3',
      },
      {
        src: '/images/project-4-4.jpg',
        width: '1600px',
        alt: 'Project 4 image 4',
      },
    ],

    description: `Aliquam ut auctor ex, vitae ullamcorper ipsum. Ut sed pretium nisi. Proin non congue enim. Sed quis lorem vitae ante consectetur maximus et eget lacus. Phasellus tellus justo, sagittis eu. `,
    bgColor: '#000000',
    textColor: 'var( --color--light)',
    featured: false,
  },
  {
    title: 'Donec',
    slug: 'project-3',
    metaDescription:
      'Vivamus id risus condimentum, feugiat metus eget, suscipit lectus. Aliquam luctus dui sed quam blandit, ac hendrerit mi ullamcorper. Duis interdum mollis molestie. Sed sapien mauris, scelerisque eu lacus vitae. ',

    skills: ['React', 'Web Development'],
    images: [
      {
        src: '/images/project-2-1.jpg',
        width: '1440px',
        alt: 'Project 2 image 1',
      },
      {
        src: '/images/project-2-2.jpg',
        width: '500px',
        alt: 'Project 2 image 2',
      },
      {
        src: '/images/project-2-3.jpg',
        width: '1500px',
        alt: 'Project 2 image 3',
      },
      {
        src: '/images/project-2-4.jpg',
        width: '500px',
        alt: 'Project 2 image 4',
      },
      {
        src: '/images/project-2-5.jpg',
        width: '1200px',
        alt: 'Project 2 image 5',
      },
    ],
    description: `Cras sit amet est et nisl auctor aliquet id eget enim. Praesent eleifend lorem quis sem tristique viverra. Mauris eleifend sed nulla vitae molestie. Quisque et mi finibus, semper libero non, tincidunt lectus. Praesent aliquam augue sollicitudin cursus mattis. Curabitur. `,
    bgColor: '#df7496',
    textColor: 'var( --color--dark)',
    featured: true,
  },
  {
    title: 'Nam condimentum',
    slug: 'project-4',
    metaDescription:
      'Vestibulum ultrices magna nulla, ut mattis quam suscipit et. Ut varius tortor diam, quis auctor mi euismod vel. Proin consectetur.',
    skills: ['React', 'Web Development'],
    images: [
      {
        src: '/images/project-3-1.jpg',
        width: '1440px',
        alt: 'Project 3 image 1',
      },
      {
        src: '/images/project-3-2.jpg',
        width: '500px',
        alt: 'Project 3 image 2',
      },
      {
        src: '/images/project-3-3.jpg',
        width: '1440px',
        alt: 'Project 3 image 3',
      },
      {
        src: '/images/project-3-4.jpg',
        width: '500px',
        alt: 'Project 3 image 4',
      },
      {
        src: '/images/project-3-5.jpg',
        width: '1440px',
        alt: 'Project 3 image 5',
      },
    ],
    description: `Cras pellentesque vitae sapien non laoreet. Curabitur quis dui ullamcorper, feugiat lorem at, eleifend velit. Morbi in lectus pellentesque, placerat sem vel, venenatis leo. Fusce sem metus, accumsan ornare interdum non, sagittis at ligula. Nulla quis lorem sit amet felis. `,
    bgColor: '#ffe030',
    textColor: 'var( --color--dark)',
    featured: true,
  },
];
