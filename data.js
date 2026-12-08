// Single source of truth for Bo Zhang's homepage.
// Edit this file directly to add news, publications, or CV items — no build tools or _pages config needed.

window.SITE_DATA = {
  profile: {
    name: "Bo Zhang",
    chineseName: "张博",
    role: "Ph.D. Student · Computer Science",
    affiliation: "Northwestern Polytechnical Univ.",
    department: "School of Computer Science",
    location: "Xi'an, China",
    highlightTag: "@USENIX Security'25, SEA, USA",
    avatar: "./assets/img/prof_pic.jpg",
    favicon: "./assets/img/study.png",
    shortBio:
      "Researching privacy computing, oblivious storage, and system security.",
    email: "bo.zhang@mail.nwpu.edu.cn",
    socials: [
      {
        label: "Email",
        href: "mailto:bo.zhang@mail.nwpu.edu.cn",
        icon: "mail",
      },
      {
        label: "GitHub",
        href: "https://github.com/BoZhangCS",
        icon: "github",
      },
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?user=ILlvovoAAAAJ",
        icon: "scholar",
      },
      {
        label: "ORCID",
        href: "https://orcid.org/0000-0002-5015-6949",
        icon: "orcid",
      },
    ],
    about: {
      intro:
        'Bo Zhang is a Ph.D. student at the <a href="https://jsj.nwpu.edu.cn/" target="_blank" rel="noopener">School of Computer Science</a>, <a href="https://www.nwpu.edu.cn/" target="_blank" rel="noopener">Northwestern Polytechnical University</a>, supervised by <a href="https://harrycui.github.io/" target="_blank" rel="noopener"><strong>Prof. Helei Cui</strong></a>.',
      paragraphs: [
        "His research focuses on <strong>privacy computing and system security</strong>, including oblivious storage (ORAM), oblivious traffic switching, trusted crowd computing, and encrypted data deduplication in decentralized cloud storage.",
        "He has published papers in top-tier conferences such as <strong>USENIX Security</strong> and <strong>IEEE INFOCOM</strong>, as well as flagship journals including <strong>IEEE TDSC</strong> and <strong>JISA</strong>.",
        "During his undergraduate studies, he was among the inaugural cohort of the <strong>Kang Jichang Class</strong> and graduated in 2023 as an <strong>Outstanding Graduate (ranking 1/227)</strong> of the School of Computer Science at Northwestern Polytechnical University.",
      ],
      interests: [
        "Privacy Computing",
        "System Security",
        "Oblivious Storage (ORAM)",
        "Trusted Crowd Computing",
        "Encrypted & Decentralized Storage",
      ],
      motto:
        "Passionate about practical and deployable solutions for system security and privacy protection, aiming to produce solid and impactful research contributions.",
    },
  },

  coauthors: {
    "Helei Cui": "https://harrycui.github.io/",
    "Yaxing Chen": "https://scholar.google.com/citations?user=G-CrIW8AAAAJ&hl=en",
    "Xiaoning Liu": "https://maggichk.github.io/",
    "Zhiwen Yu": "https://www.crowdos.cn/yu/publication.htm",
    "Bin Guo": "http://www.guob.org/",
    "Xingliang Yuan": "https://xyuancs.github.io/",
    "Cong Wang": "https://www.cs.cityu.edu.hk/~congwang/",
    "Hao Zeng": "https://scholar.google.com/citations?user=p-IaW20AAAAJ&hl=zh-CN",
    "Chengjun Cai": "https://caichengjun01.github.io/",
    "Xiaoli Zhang": "https://scholar.google.com/citations?user=iYETIrMAAAAJ&hl=en",
    "Yuefeng Du": "https://duyuefeng0708.github.io/",
  },

  news: [
    {
      date: "2026-05",
      badge: "Award",
      title: "MeCo selected as Best Paper Nominee at AAMAS 2026",
      text: 'Our paper "MeCo: Enhancing LLM-Empowered Multi-Robot Collaboration via Similar Task Memoization" was selected as a Best Paper nominee at AAMAS 2026. Congratulations to Baiqing!',
    },
    {
      date: "2026-04",
      badge: "CCF B",
      title: "ObliMIG accepted by ICDCS 2026",
      text: 'Our paper "ObliMIG: Enabling Data Migration on Oblivious Storage without Interruption" was accepted by ICDCS 2026.',
    },
    {
      date: "2025-12",
      badge: "CCF B",
      title: "MeCo accepted by AAMAS 2026",
      text: 'Collaboration paper "MeCo: Enhancing LLM-Empowered Multi-Robot Collaboration via Similar Task Memoization" was accepted by AAMAS 2026.',
    },
    {
      date: "2025-12",
      badge: "CCF A",
      title: "O-TSN accepted by IEEE INFOCOM 2026",
      text: 'Paper "O-TSN: Enabling Oblivious Traffic Switch for Time-Sensitive Networking" was accepted by IEEE INFOCOM 2026.',
    },
    {
      date: "2025-06",
      badge: "CCF A",
      title: "DCrowd accepted by IEEE TDSC 2025",
      text: 'Collaboration paper "DCrowd: Decentralized Mobile Crowdsensing via Proof of Task Assignment Blockchain" was accepted by IEEE TDSC 2025. Congratulations to Hao Zeng!',
    },
    {
      date: "2025-02",
      badge: "CCF A",
      title: "Fair Trading Survey accepted by IEEE TDSC 2025",
      text: 'Collaboration paper "Decentralized and Fair Trading via Blockchain: The Journey So Far and the Road Ahead" was accepted by IEEE TDSC 2025. Congratulations to Hao Zeng!',
    },
    {
      date: "2025-01",
      badge: "CCF A",
      title: "V-ORAM accepted by USENIX Security 2025",
      text: 'Paper "V-ORAM: A Versatile and Adaptive ORAM Framework with Service Transformation for Dynamic Workloads" was accepted by USENIX Security 2025.',
    },
    {
      date: "2024-12",
      badge: "CCF A",
      title: "SenFEED accepted by IEEE INFOCOM 2025",
      text: 'Collaboration paper "SenFEED: Dynamic Decentralized Oracle Services for Accurate and Real-Time Sensor Data" was accepted by IEEE INFOCOM 2025. Congratulations to Hao Zeng!',
    },
  ],

  publications: [
    {
      id: "zhang2026oblimig",
      year: 2026,
      title: "ObliMIG: Enabling Data Migration on Oblivious Storage without Interruption",
      authors: ["Bo Zhang", "Helei Cui*", "Zhe Peng", "Yu Hua", "Zhiwen Yu", "Bin Guo"],
      venue: "International Conference on Distributed Computing Systems (ICDCS)",
      tier: "CCF B",
      selected: true,
      firstAuthor: true,
      bibtex: `@inproceedings{zhang2026oblimig,
  title={ObliMIG: Enabling Data Migration on Oblivious Storage without Interruption},
  author={Zhang, Bo and Cui*, Helei and Peng, Zhe and Hua, Yu and Yu, Zhiwen and Guo, Bin},
  booktitle={International Conference on Distributed Computing Systems (ICDCS)},
  year={2026}
}`,
    },
    {
      id: "zhang2026otsn",
      year: 2026,
      title: "O-TSN: Enabling Oblivious Traffic Switch for Time-Sensitive Networking",
      authors: ["Bo Zhang", "Helei Cui*", "Cong Wang", "Xingliang Yuan", "Zhiwen Yu", "Bin Guo"],
      venue: "IEEE Conference on Computer Communications (IEEE INFOCOM)",
      tier: "CCF A",
      selected: true,
      firstAuthor: true,
      bibtex: `@inproceedings{zhang2026otsn,
  title={O-TSN: Enabling Oblivious Traffic Switch for Time-Sensitive Networking},
  author={Zhang, Bo and Cui*, Helei and Wang, Cong and Yuan, Xingliang and Yu, Zhiwen and Guo, Bin},
  booktitle={IEEE Conference on Computer Communications (IEEE INFOCOM)},
  year={2026}
}`,
    },
    {
      id: "wang2026meco",
      year: 2026,
      title: "MeCo: Enhancing LLM-Empowered Multi-Robot Collaboration via Similar Task Memoization",
      authors: ["Baiqing Wang", "Helei Cui*", "Bo Zhang", "Xiaolong Zheng", "Bin Guo", "Zhiwen Yu"],
      venue: "International Conference on Autonomous Agents and Multi-Agent Systems (AAMAS)",
      tier: "CCF B",
      note: "Best Paper Nominee",
      selected: true,
      firstAuthor: false,
      bibtex: `@inproceedings{wang2026meco,
  title={MeCo: Enhancing LLM-Empowered Multi-Robot Collaboration via Similar Task Memoization},
  author={Wang, Baiqing and Cui*, Helei and Zhang, Bo and Zheng, Xiaolong and Guo, Bin and Yu, Zhiwen},
  booktitle={International Conference on Autonomous Agents and Multi-Agent Systems (AAMAS)},
  year={2026},
  note={Best Paper Nominee}
}`,
    },
    {
      id: "zhang2025v",
      year: 2025,
      title: "V-ORAM: A Versatile and Adaptive ORAM Framework with Service Transformation for Dynamic Workloads",
      authors: ["Bo Zhang", "Helei Cui*", "Xingliang Yuan", "Zhiwen Yu", "Bin Guo"],
      venue: "USENIX Security Symposium (USENIX Security)",
      tier: "CCF A",
      selected: true,
      firstAuthor: true,
      links: {
        paper: "https://github.com/BoZhangCS/V-ORAM/blob/main/Full-version.pdf",
        code: "https://github.com/BoZhangCS/V-ORAM",
        slides: "./assets/pdf/Security25-V-ORAM.pdf",
      },
      bibtex: `@inproceedings{zhang2025v,
  title={V-ORAM: A Versatile and Adaptive ORAM Framework with Service Transformation for Dynamic Workloads},
  author={Zhang, Bo and Cui*, Helei and Yuan, Xingliang and Yu, Zhiwen and Guo, Bin},
  booktitle={USENIX Security Symposium (USENIX Security)},
  year={2025}
}`,
    },
    {
      id: "zeng2025senfeed",
      year: 2025,
      title: "SenFEED: Dynamic Decentralized Oracle Services for Accurate and Real-Time Sensor Data",
      authors: ["Hao Zeng", "Helei Cui*", "Cong Wang", "Bo Zhang", "Zhiwen Yu", "Bin Guo"],
      venue: "IEEE Conference on Computer Communications (IEEE INFOCOM)",
      tier: "CCF A",
      selected: true,
      firstAuthor: false,
      links: {
        paper: "https://ieeexplore.ieee.org/document/11044714",
      },
      bibtex: `@inproceedings{zeng2025senfeed,
  title={SenFEED: Dynamic Decentralized Oracle Services for Accurate and Real-Time Sensor Data},
  author={Zeng, Hao and Cui*, Helei and Wang, Cong and Zhang, Bo and Yu, Zhiwen and Guo, Bin},
  booktitle={IEEE Conference on Computer Communications (IEEE INFOCOM)},
  year={2025}
}`,
    },
    {
      id: "zeng2025dcrowd",
      year: 2025,
      title: "DCrowd: Decentralized Mobile Crowdsensing Via Proof of Task Assignment Blockchain",
      authors: ["Hao Zeng", "Helei Cui*", "Xiaoli Zhang", "Bo Zhang", "Yuefeng Du", "Bin Guo", "Zhiwen Yu"],
      venue: "IEEE Transactions on Dependable and Secure Computing (IEEE TDSC)",
      tier: "CCF A",
      selected: true,
      firstAuthor: false,
      links: {
        paper: "https://ieeexplore.ieee.org/document/11050926",
      },
      bibtex: `@article{zeng2025dcrowd,
  title={DCrowd: Decentralized Mobile Crowdsensing Via Proof of Task Assignment Blockchain},
  author={Zeng, Hao and Cui*, Helei and Zhang, Xiaoli and Zhang, Bo and Du, Yuefeng and Guo, Bin and Yu, Zhiwen},
  journal={IEEE Transactions on Dependable and Secure Computing (IEEE TDSC)},
  year={2025}
}`,
    },
    {
      id: "zeng2025decentralized",
      year: 2025,
      title: "Decentralized and Fair Trading via Blockchain: The Journey So Far and the Road Ahead",
      authors: ["Hao Zeng", "Helei Cui*", "Man Li", "Bo Zhang", "Chengjun Cai", "Zhiwen Yu", "Bin Guo"],
      venue: "IEEE Transactions on Dependable and Secure Computing (IEEE TDSC)",
      tier: "CCF A",
      selected: true,
      firstAuthor: false,
      links: {
        paper: "https://ieeexplore.ieee.org/document/10908867/",
      },
      bibtex: `@article{zeng2025decentralized,
  title={Decentralized and Fair Trading via Blockchain: The Journey So Far and the Road Ahead},
  author={Zeng, Hao and Cui*, Helei and Li, Man and Zhang, Bo and Cai, Chengjun and Yu, Zhiwen and Guo, Bin},
  journal={IEEE Transactions on Dependable and Secure Computing (IEEE TDSC)},
  year={2025}
}`,
    },
    {
      id: "zhang2023decentralized",
      year: 2023,
      title: "Decentralized and secure deduplication with dynamic ownership in MLaaS",
      authors: ["Bo Zhang", "Helei Cui*", "Xiaoning Liu", "Yaxing Chen", "Zhiwen Yu", "Bin Guo"],
      venue: "Journal of Information Security and Applications (JISA)",
      tier: "CCF C",
      selected: false,
      firstAuthor: true,
      links: {
        paper: "https://www.sciencedirect.com/science/article/pii/S2214212623001084",
        code: "https://github.com/BoZhangCS/Dcsdedup-JISA",
      },
      bibtex: `@article{zhang2023decentralized,
  title={Decentralized and secure deduplication with dynamic ownership in MLaaS},
  author={Zhang, Bo and Cui*, Helei and Liu, Xiaoning and Chen, Yaxing and Yu, Zhiwen and Guo, Bin},
  journal={Journal of Information Security and Applications (JISA)},
  year={2023}
}`,
    },
    {
      id: "zhang2022enabling",
      year: 2022,
      title: "Enabling secure deduplication in encrypted decentralized storage",
      authors: ["Bo Zhang", "Helei Cui*", "Yaxing Chen", "Xiaoning Liu", "Zhiwen Yu", "Bin Guo"],
      venue: "International Conference on Network and System Security (NSS)",
      tier: "EI",
      selected: false,
      firstAuthor: true,
      links: {
        paper: "https://link.springer.com/chapter/10.1007/978-3-031-23020-2_26",
        code: "https://github.com/BoZhangCS/Dcsdedup-NSS",
      },
      bibtex: `@inproceedings{zhang2022enabling,
  title={Enabling secure deduplication in encrypted decentralized storage},
  author={Zhang, Bo and Cui*, Helei and Chen, Yaxing and Liu, Xiaoning and Yu, Zhiwen and Guo, Bin},
  booktitle={International Conference on Network and System Security (NSS)},
  year={2022}
}`,
    },
  ],

  cv: {
    education: [
      {
        degree: "Ph.D. Candidate in Computer Science and Technology",
        institution: "Northwestern Polytechnical University",
        period: "2023.09 – Present",
        logo: "./assets/img/school_logos/nwpu.png",
        details: [
          'Supervised by <a href="https://harrycui.github.io/" target="_blank" rel="noopener">Prof. Helei Cui</a>',
          "Research focus: Oblivious Storage, Trusted Crowd Computing, Encrypted Storage",
        ],
      },
      {
        degree: "Bachelor of Engineering (B.Eng.) in Computer Science and Technology",
        institution: "Northwestern Polytechnical University",
        period: "2019.09 – 2023.07",
        logo: "./assets/img/school_logos/nwpu.png",
        details: [
          'Supervised by <a href="https://harrycui.github.io/" target="_blank" rel="noopener">Prof. Helei Cui</a>',
          "Inaugural cohort of the Kang Jichang Class; Outstanding Graduate (ranking 1/227)",
        ],
      },
    ],
    services: [
      {
        category: "Conference Services",
        items: [
          {
            role: "Artifact Evaluation Committee",
            venue: "USENIX Security Symposium (USENIX Security)",
            years: "2026",
          },
        ],
      },
      {
        category: "Journal Reviewer",
        items: [
          {
            role: "Reviewer",
            venue: "IEEE Transactions on Services Computing (TSC)",
            years: "2025",
          },
          {
            role: "Reviewer",
            venue: "CCF Transactions on Pervasive Computing and Interaction (TPCI)",
            years: "2025",
          },
        ],
      },
    ],
  },
};
