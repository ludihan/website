import type { Locale } from '../utils/i18n'

export const site = {
  url: 'https://ludihan.com',
  name: 'Lucca Han',
  email: 'luccad.han@gmail.com',
  // Contact links are always listed email, LinkedIn, GitHub: employers look for LinkedIn first.
  linkedin: 'https://linkedin.com/in/lucca-han/',
  github: 'https://github.com/ludihan',
  // The line under the role on the banner.
  headline: ['Full Stack', 'TypeScript', 'React', 'Go'],
}

export const skills = {
  languages: ['TypeScript', 'JavaScript', 'Go', 'Rust', 'Python', 'PHP', 'Java', 'C', 'Elixir', 'SQL'],
  frontend: ['React', 'Next.js', 'Svelte / SvelteKit', 'Tailwind CSS', 'Vite'],
  backend: ['Node.js', 'Go', 'Django', 'Phoenix', 'PostgreSQL', 'SQLite', 'RabbitMQ'],
  mobile: ['React Native / Expo', 'Kotlin', 'Jetpack Compose'],
  devops: ['Linux', 'Docker', 'Git', 'Nix / NixOS', 'Shell', 'n8n', 'GitHub Actions', 'Jenkins', 'VPS', 'AWS', 'GCP', 'Vercel'],
  ai: ['Claude', 'ChatGPT', 'Gemini', 'OpenCode', 'Jev'],
}

export type SkillGroup = keyof typeof skills

export interface Role {
  org: string
  title: string
  period: string
  place: string
  summary: string
  stack: string[]
}

export interface Education {
  school: string
  title: string
  period: string
  place: string
  /** Shown in the detail column, not the title. */
  grade?: string
  summary?: string
  coursework?: string[]
}

interface ProfileText {
  role: string
  /** City and country, short, for the cover and masthead. */
  place: string
  lead: string
  facts: { label: string, value: string }[]
  cta: { projects: string, email: string, about: string, copyEmail: string, emailCopied: string }
  workTitle: string
  workAll: string
  roles: Role[]
  educationTitle: string
  education: Education[]
  skillsTitle: string
  skillLabels: Record<SkillGroup, string>
  about: {
    title: string
    summary: string
    focusTitle: string
    focus: { title: string, text: string, tags: string[] }[]
    courseworkLabel: string
    languagesTitle: string
    languages: string[]
  }
}

export const profileText: Record<Locale, ProfileText> = {
  en: {
    role: 'Software Engineer',
    place: 'Manaus, Brazil',
    lead: 'I build web applications end to end: React and Next.js front-ends, Node.js, Go and Python back-ends, databases and the Linux/Docker tooling around them. Computer Science graduate based in Manaus, Brazil.',
    facts: [
      { label: 'Based in', value: 'Manaus, Amazonas, Brazil (UTC−4)' },
      { label: 'Now', value: 'Full-stack developer at Masf Refeições' },
      { label: 'Education', value: 'B.Sc. Computer Science, UNIFOR' },
      { label: 'Languages', value: 'English, Portuguese' },
    ],
    cta: {
      projects: 'View projects',
      email: 'Email me',
      about: 'Full background',
      copyEmail: 'Copy email address',
      emailCopied: 'Email copied!',
    },
    workTitle: 'Experience',
    workAll: 'Full background',
    roles: [
      {
        org: 'Masf Refeições',
        title: 'Full-Stack Developer',
        period: 'Jun. 2026 – present',
        place: 'Manaus, Brazil',
        summary:
          'Designed and built an internal IT and maintenance ticketing system (198–286 tickets/month) with an admin dashboard, anonymous reporting and HMAC-hashed tracking. Build and maintain full-stack web applications and internal tools across company departments, covering requirements, database modeling, security and production reliability.',
        stack: ['TypeScript', 'React', 'Next.js', 'SvelteKit', 'Tailwind CSS', 'Node.js', 'Go', 'PHP', 'PostgreSQL', 'SQLite'],
      },
      {
        org: 'Oswaldo Cruz Foundation (FIOCRUZ) / FIOTEC',
        title: 'Full-Stack Developer Intern',
        period: 'May 2025 – Dec. 2025',
        place: 'Eusébio, Brazil (hybrid)',
        summary:
          'Developed responsive front-end interfaces for Helper, a laboratory-support web app for automated analysis of RT-qPCR run files, and integrated them with a Django REST API and PostgreSQL in a Docker-containerized environment, significantly cutting manual analysis time for laboratory specialists.',
        stack: ['React', 'Vite', 'Tailwind CSS', 'Django', 'PostgreSQL', 'Docker'],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        school: 'Wyden',
        title: 'Postgraduate Program in Full Stack Development',
        period: 'Jul. 2026 – ongoing',
        place: 'Manaus, Brazil',
        coursework: [
          'Big Data Fundamentals',
          'Website Creation and Programming',
          'Cloud Computing',
          'Back-End Development',
          'Front-End Development',
          'Database Design and Implementation',
          'DevOps Methodology',
          'Information Security Fundamentals',
        ],
      },
      {
        school: 'University of Fortaleza (UNIFOR)',
        title: 'Bachelor’s Degree in Computer Science',
        grade: 'GPA 8.37/10.0',
        period: 'Feb. 2022 – Dec. 2025',
        place: 'Fortaleza, Brazil',
        coursework: [
          'Data Structures',
          'Databases',
          'Web Development',
          'Computer Graphics',
          'Mobile Development',
          'Functional Programming',
          'Object Oriented Programming',
          'Operating Systems',
          'Artificial Intelligence',
        ],
      },
      {
        school: 'Quest Language Studies',
        title: 'English Language Exchange Program',
        period: 'Jan. 2019',
        place: 'Toronto, Canada',
        summary:
          'One-month exchange program to put my English to the test in a fully immersive, English-speaking environment.',
      },
    ],
    skillsTitle: 'Skills',
    skillLabels: {
      languages: 'Programming languages',
      frontend: 'Front-end',
      backend: 'Back-end & data',
      mobile: 'Mobile',
      devops: 'DevOps & tooling',
      ai: 'AI-assisted development',
    },
    about: {
      title: 'About me',
      summary:
        'Computer Science graduate and software engineer with experience in web development, game development and automation. I like building correct, efficient solutions, and I keep learning through hands-on projects.',
      focusTitle: 'What I work on',
      focus: [
        {
          title: 'Web development',
          text: 'Front-end and back-end, from React and Next.js interfaces to Node.js, Go and Python services.',
          tags: ['React', 'Next.js', 'Node.js', 'Go', 'Python', 'PostgreSQL'],
        },
        {
          title: 'Linux & DevOps',
          text: 'Linux user, working with Docker, Nix and the shell, CI/CD with GitHub Actions and Jenkins, and deploys to VPS, AWS, GCP and Vercel.',
          tags: ['Linux', 'Docker', 'NixOS', 'Shell', 'GitHub Actions', 'AWS'],
        },
        {
          title: 'Systems & embedded',
          text: 'C for embedded and systems work, Rust for general projects.',
          tags: ['C', 'Rust'],
        },
        {
          title: 'Game development',
          text: 'Games and tools built with Godot.',
          tags: ['Godot', 'GDScript'],
        },
      ],
      courseworkLabel: 'Relevant coursework',
      languagesTitle: 'Spoken languages',
      languages: ['English', 'Portuguese'],
    },
  },
  pt: {
    role: 'Engenheiro de Software',
    place: 'Manaus, Brasil',
    lead: 'Construo aplicações web de ponta a ponta: front-ends em React e Next.js, back-ends em Node.js, Go e Python, bancos de dados e o ferramental de Linux/Docker ao redor. Bacharel em Ciência da Computação, baseado em Manaus.',
    facts: [
      { label: 'Localização', value: 'Manaus, Amazonas, Brasil (UTC−4)' },
      { label: 'Atualmente', value: 'Desenvolvedor full-stack na Masf Refeições' },
      { label: 'Formação', value: 'Bacharel em Ciência da Computação, UNIFOR' },
      { label: 'Idiomas', value: 'Inglês, Português' },
    ],
    cta: {
      projects: 'Ver projetos',
      email: 'Enviar email',
      about: 'Trajetória completa',
      copyEmail: 'Copiar endereço de email',
      emailCopied: 'Email copiado!',
    },
    workTitle: 'Experiência',
    workAll: 'Trajetória completa',
    roles: [
      {
        org: 'Masf Refeições',
        title: 'Desenvolvedor Full-Stack',
        period: 'jun. 2026 – atual',
        place: 'Manaus, Brasil',
        summary:
          'Projetei e desenvolvi o sistema interno de chamados de TI e manutenção (198–286 chamados/mês), com painel administrativo, denúncias anônimas e rastreamento via hash HMAC. Desenvolvo e mantenho aplicações web full-stack e ferramentas internas entre os setores da empresa, cobrindo requisitos, modelagem de banco de dados, segurança e sustentação em produção.',
        stack: ['TypeScript', 'React', 'Next.js', 'SvelteKit', 'Tailwind CSS', 'Node.js', 'Go', 'PHP', 'PostgreSQL', 'SQLite'],
      },
      {
        org: 'Fundação Oswaldo Cruz (FIOCRUZ) / FIOTEC',
        title: 'Estagiário em Desenvolvimento Full-Stack',
        period: 'mai. 2025 – dez. 2025',
        place: 'Eusébio, Brasil (híbrido)',
        summary:
          'Desenvolvi interfaces front-end responsivas para o Helper, aplicação web de suporte laboratorial para análise automatizada de arquivos de corridas RT-qPCR, integrando o front-end à API REST em Django e PostgreSQL em ambiente containerizado com Docker, reduzindo significativamente o tempo de análise manual dos especialistas.',
        stack: ['React', 'Vite', 'Tailwind CSS', 'Django', 'PostgreSQL', 'Docker'],
      },
    ],
    educationTitle: 'Formação',
    education: [
      {
        school: 'Wyden',
        title: 'Pós-graduação em Desenvolvimento Full Stack',
        period: 'jul. 2026 – em andamento',
        place: 'Manaus, Brasil',
        coursework: [
          'Fundamentos de Big Data',
          'Criação e Programação de Websites',
          'Cloud Computing',
          'Desenvolvimento Back-End',
          'Desenvolvimento Front-End',
          'Projeto e Implementação de Banco de Dados',
          'Método DevOps',
          'Fundamentos de Segurança da Informação',
        ],
      },
      {
        school: 'Universidade de Fortaleza (UNIFOR)',
        title: 'Bacharelado em Ciência da Computação',
        grade: 'Média 8,37/10,0',
        period: 'fev. 2022 – dez. 2025',
        place: 'Fortaleza, Brasil',
        coursework: [
          'Estruturas de Dados',
          'Bancos de Dados',
          'Desenvolvimento Web',
          'Computação Gráfica',
          'Desenvolvimento Mobile',
          'Programação Funcional',
          'Programação Orientada a Objetos',
          'Sistemas Operacionais',
          'Inteligência Artificial',
        ],
      },
      {
        school: 'Quest Language Studies',
        title: 'Intercâmbio de Inglês',
        period: 'jan. 2019',
        place: 'Toronto, Canadá',
        summary: 'Intercâmbio de um mês para testar meu inglês em um ambiente de imersão total.',
      },
    ],
    skillsTitle: 'Habilidades',
    skillLabels: {
      languages: 'Linguagens de programação',
      frontend: 'Front-end',
      backend: 'Back-end e dados',
      mobile: 'Mobile',
      devops: 'DevOps e ferramentas',
      ai: 'Desenvolvimento com IA',
    },
    about: {
      title: 'Sobre mim',
      summary:
        'Bacharel em Ciência da Computação e engenheiro de software, com experiência em desenvolvimento web, desenvolvimento de jogos e automação. Gosto de criar soluções corretas e eficientes, e sigo aprendendo através de projetos práticos.',
      focusTitle: 'No que eu trabalho',
      focus: [
        {
          title: 'Desenvolvimento web',
          text: 'Front-end e back-end, de interfaces em React e Next.js a serviços em Node.js, Go e Python.',
          tags: ['React', 'Next.js', 'Node.js', 'Go', 'Python', 'PostgreSQL'],
        },
        {
          title: 'Linux e DevOps',
          text: 'Usuário de Linux, trabalhando com Docker, Nix e o shell, CI/CD com GitHub Actions e Jenkins, e deploys em VPS, AWS, GCP e Vercel.',
          tags: ['Linux', 'Docker', 'NixOS', 'Shell', 'GitHub Actions', 'AWS'],
        },
        {
          title: 'Sistemas e embarcados',
          text: 'C para embarcados e sistemas, Rust para projetos em geral.',
          tags: ['C', 'Rust'],
        },
        {
          title: 'Desenvolvimento de jogos',
          text: 'Jogos e ferramentas feitos com Godot.',
          tags: ['Godot', 'GDScript'],
        },
      ],
      courseworkLabel: 'Disciplinas relevantes',
      languagesTitle: 'Idiomas falados',
      languages: ['Inglês', 'Português'],
    },
  },
}
