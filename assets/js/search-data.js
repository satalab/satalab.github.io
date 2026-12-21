// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/index.html";
          },
        },{id: "nav-professor",
          title: "Professor",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/professor/";
          },
        },{id: "nav-members",
          title: "Members",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/members/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "post-welcome-aboard-hyewon",
        
          title: "Welcome aboard, Hyewon!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/lab_9/";
          
        },
      },{id: "post-prof-se-min-lim-will-serve-on-the-program-committee-for-hpc-asia-2027",
        
          title: "Prof. Se-Min Lim will serve on the Program Committee for HPC Asia 2027!...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/lab_8/";
          
        },
      },{id: "post-sang-jun-receives-the-best-paper-award-at-kcc2026",
        
          title: "Sang-Jun receives the Best Paper Award at KCC2026!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/lab_7/";
          
        },
      },{id: "post-sata-lab-released-blueyosys-a-boilerplate-codebase-for-embedded-fpga-kernel-development-via-yosyshq-amp-bsv",
        
          title: "SATA Lab released blueYosys, a boilerplate codebase for embedded FPGA kernel development via...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/opensource_2/";
          
        },
      },{id: "post-our-paper-has-been-accepted-to-iccad",
        
          title: "Our paper has been accepted to ICCAD!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/papers_2/";
          
        },
      },{id: "post-our-paper-has-been-accepted-to-isca",
        
          title: "Our paper has been accepted to ISCA!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/papers_1/";
          
        },
      },{id: "post-sata-lab-released-bluevitis-a-boilerplate-codebase-for-amd-fpga-kernel-development-using-bluespec-systemverilog",
        
          title: "SATA Lab released blueVitis, a boilerplate codebase for AMD FPGA kernel development using...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/opensource_1/";
          
        },
      },{id: "post-sata-lab-received-a-generous-donation-from-amd",
        
          title: "SATA Lab received a generous donation from AMD!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2026/lab_6/";
          
        },
      },{id: "post-welcome-aboard-sion",
        
          title: "Welcome aboard, Sion!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2025/lab_5/";
          
        },
      },{id: "post-welcome-aboard-seoyoung",
        
          title: "Welcome aboard, Seoyoung!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2025/lab_4/";
          
        },
      },{id: "post-prof-se-min-lim-will-be-serving-on-the-session-chair-for-pact-2025",
        
          title: "Prof. Se-Min Lim will be serving on the session chair for PACT 2025!...",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2025/lab_3/";
          
        },
      },{id: "post-welcome-aboard-hunjune-and-sangjun",
        
          title: "Welcome aboard, Hunjune and Sangjun!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2025/lab_2/";
          
        },
      },{id: "post-sata-lab-39-s-homepage-has-been-officially-launched",
        
          title: "SATA Lab&#39;s homepage has been officially launched!",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/news/2025/lab_1/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "projects-domain-specific-architectures",
          title: 'Domain-Specific Architectures',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/research_1/";
            },},{id: "projects-heterogeneous-computing-platform",
          title: 'Heterogeneous Computing Platform',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/research_2/";
            },},{id: "projects-disaggregated-systems",
          title: 'Disaggregated Systems',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/research_3/";
            },},{id: "projects-memory-or-storage-centric-processing",
          title: 'Memory or Storage-Centric Processing',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/research/research_4/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
