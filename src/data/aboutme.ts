export interface AboutMe {
  name: string;
  title: string;
  department?: string;
  institution: string;
  description: string;
  researchSummary: string;
  researchInterests: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  rsUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
  addressOffice?: string;
  addressURL?: string;
  lastUpdated?: string;
}

// export const aboutMe: AboutMe = {
//   name: "Jane R. Smith",
//   title: "Ph.D. Candidate",
//   institution: "Stanford University",
//   // Note that links work in the description
//   description:
//     "I'm a final-year <a href='https://www.stanford.edu'>PhD candidate</a> working at the intersection of causal inference and machine learning. My research focuses on developing robust, interpretable systems that can reason about cause and effect in complex environments.",
//   email: "______@stanford.edu",
//   imageUrl:
//     "https://images.unsplash.com/photo-1581481615985-ba4775734a9b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   googleScholarUrl: "https://scholar.google.com/citations?user=bWtMl_MAAAAJ",
//   githubUsername: "janesmith",
//   linkedinUsername: "janesmith",
//   twitterUsername: "janesmith",
//   blogUrl: "https://",
//   cvUrl: "https://",
//   institutionUrl: "https://www.stanford.edu",
//   // altName: "",
//   // secretDescription: "I like dogs.",
// };

export const aboutMe: AboutMe = {
  name: "Byeongju Woo",
  title: "First year Ph.D. Student",
  department: "Computer Science & Engineering",
  institution: "University of Michigan",
  // Note that links work in the description
  description:
    // "I'm a final-year <a href='https://www.stanford.edu'>PhD candidate</a> working at the intersection of causal inference and machine learning. My research focuses on developing robust, interpretable systems that can reason about cause and effect in complex environments.",
    // until 26.01.16
    // "I am a first lieutenant in the Republic of Korea Air Force (ROKAF), currently serving as a research officer \
    // at the <a href='https://www.add.re.kr/eps'>Agency for Defense Development (ADD)</a>, the Korean counterpart \
    // to the U.S. DARPA. I am fortunate to work under the guidance of <a href='https://web.eecs.umich.edu/~stellayu/'>Prof. Stella X. Yu</a> \
    // from the <a href='https://umich.edu/'>University of Michigan</a> and <a href='https://sites.google.com/view/sangwoomo'>Prof. Sangwoo Mo</a> \
    // from <a href='https://www.postech.ac.kr/eng/'>POSTECH</a>. Previously, I completed my bachelor's degree (<em>Summa Cum Laude</em>) \
    // in Computer Science and Engineering at <a href='https://www.postech.ac.kr/eng/'>POSTECH</a>.\
    // ",
    // from 26.01.17
    "Hi! I'm a Ph.D. student in Computer Science and Engineering at the University of Michigan, \
    advised by Prof. <a href='https://web.eecs.umich.edu/~stellayu/'>Stella Yu</a>.<br />\
    Previously, I completed my bachelor's degree (<em>Summa Cum Laude</em>) \
    in Computer Science and Engineering at POSTECH. \
    ",
  researchSummary:
    "My research focuses on how machines learn to organize visual information into meaningful units for efficient, robust, and adaptive perception and action in the physical world.",
  researchInterests: `
    <p>Many modern vision-language and vision-language-action models process visual inputs as sequences of patch-level tokens. The computational cost of processing large numbers of redundant tokens poses a major challenge to scalability, particularly for long videos and long-horizon robotic tasks.</p>
    <p>Humans often reason about scenes and plan actions in terms of objects, their parts, and their relationships rather than individual pixels. We naturally group visual information into meaningful units and flexibly shift between levels of detail as needed.</p>
    <p>I hypothesize that introducing perceptual grouping as an inductive bias, together with bidirectional interactions across levels of abstraction, can enable more efficient, robust, and adaptive perception and action.</p>
    <p>My first step in this direction is <a href="/CAFT/">CAFT</a>, where we progressively group visual regions and align them with language at both local and global levels.</p>
  `,
  email: "byeongju@umich.edu",
  imageUrl: "/images/profile_6.jpg",
  googleScholarUrl: "https://scholar.google.co.kr/citations?user=GuMKuJwAAAAJ&hl=en",
  githubUsername: "ByeongJuWoo",
  linkedinUsername: "byeongju-woo-7496322aa",
  twitterUsername: "byeongju903",
  blogUrl: "/blog",
  // cvUrl: "https://byeonghyunpak.github.io/CV_byeonghyunpak.pdf",
  cvUrl: "/CV_26_10_22.pdf",
  // rsUrl: "/CV_byeonghyunpak.pdf",
  institutionUrl: "https://umich.edu",
  // altName: "",
  // secretDescription: "I like dogs.",
  addressOffice:"Ann Arbor, Michigan",
  addressURL:"https://www.google.com/maps/search/?api=1&query=Ann+Arbor%2C+Michigan",
  lastUpdated: "December 16, 2026",
};
