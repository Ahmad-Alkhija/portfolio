import React from 'react';
import { 
  SiPython, SiPytorch, SiReact, SiLaravel, SiFlask, 
  SiTensorflow, SiKubernetes, SiDocker,
  SiGit, SiLinux, SiMongodb, SiPostgresql, SiMysql,
  SiFastapi, SiTailwindcss, SiTypescript, SiJavascript,
  SiNodedotjs, SiThreedotjs, SiJupyter
} from 'react-icons/si';
import { 
  FaBrain, FaCode, FaCloud, FaDatabase, FaTools, FaLanguage,
  FaRobot, FaEye, FaMusic, FaImages, FaProjectDiagram,
  FaAward, FaGraduationCap, FaCertificate
} from 'react-icons/fa';
import { TbHexagon3D } from 'react-icons/tb';

/* ═══════════════════════════════════════════
   PERSONAL INFO
   ═══════════════════════════════════════════ */

export const personalInfo = {
  name: "Ahmad Alkhija",
  title: "AI Engineer",
  subtitle: "Software Engineer",
  tagline: "Building Intelligent Systems",
  description: "I engineer intelligent systems that bridge the gap between cutting-edge AI research and practical applications. With expertise spanning deep learning, computer vision, and generative AI, I transform complex problems into elegant, scalable solutions.",
  location: "San Francisco, CA",
  email: "ahmad@example.com",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/ahmadalkhija",
    linkedin: "https://linkedin.com/in/ahmadalkhija",
    twitter: "https://twitter.com/ahmadalkhija",
  },
  portraitPlaceholder: "https://placehold.co/400x400/0F172A/14B8A6?text=AA",
  workspacePlaceholder: "https://placehold.co/1200x800/0F172A/14B8A6?text=Workspace",
};

/* ═══════════════════════════════════════════
   SKILLS
   ═══════════════════════════════════════════ */

export const skillCategories = [
  {
    title: "Programming",
    icon: FaCode,
    skills: [
      { name: "Python", level: 95, icon: SiPython },
      { name: "JavaScript", level: 90, icon: SiJavascript },
      { name: "TypeScript", level: 85, icon: SiTypescript },
      { name: "C/C++", level: 65, icon: FaCode },
    ],
  },
  {
    title: "AI & ML",
    icon: FaBrain,
    skills: [
      { name: "PyTorch", level: 92, icon: SiPytorch },
      { name: "TensorFlow", level: 80, icon: SiTensorflow },
      { name: "Diffusion Models", level: 88, icon: FaImages },
      { name: "Computer Vision", level: 85, icon: FaEye },
      { name: "NLP / LLMs", level: 82, icon: FaRobot },
      { name: "Music Generation", level: 78, icon: FaMusic },
    ],
  },
  {
    title: "Frameworks",
    icon: TbHexagon3D,
    skills: [
      { name: "React", level: 92, icon: SiReact },
      { name: "Laravel", level: 85, icon: SiLaravel },
      { name: "Flask", level: 88, icon: SiFlask },
      { name: "FastAPI", level: 82, icon: SiFastapi },
      { name: "Node.js", level: 80, icon: SiNodedotjs },
      { name: "Three.js", level: 75, icon: SiThreedotjs },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    skills: [
      { name: "AWS", level: 80, icon: FaCloud },
      { name: "Docker", level: 85, icon: SiDocker },
      { name: "Kubernetes", level: 72, icon: SiKubernetes },
      { name: "CI/CD", level: 78, icon: FaTools },
    ],
  },
  {
    title: "Databases",
    icon: FaDatabase,
    skills: [
      { name: "PostgreSQL", level: 85, icon: SiPostgresql },
      { name: "MongoDB", level: 80, icon: SiMongodb },
      { name: "MySQL", level: 82, icon: SiMysql },
    ],
  },
  {
    title: "Tools & Languages",
    icon: FaTools,
    skills: [
      { name: "Git", level: 90, icon: SiGit },
      { name: "Linux", level: 88, icon: SiLinux },
      { name: "Jupyter", level: 85, icon: SiJupyter },
      { name: "LaTeX", level: 75, icon: FaLanguage },
      { name: "TailwindCSS", level: 88, icon: SiTailwindcss },
    ],
  },
];

/* ═══════════════════════════════════════════
   EXPERIENCE
   ═══════════════════════════════════════════ */

export const experiences = [
  {
    id: 1,
    role: "Senior AI Engineer",
    company: "TechCorp AI",
    location: "San Francisco, CA",
    period: "Jan 2024 — Present",
    description: "Leading development of generative AI systems. Architecting diffusion model pipelines for image synthesis. Optimizing inference pipelines for production deployment.",
    highlights: [
      "Designed and deployed a diffusion-based image generation pipeline serving 100K+ requests/day",
      "Reduced inference latency by 60% through model quantization and CUDA optimization",
      "Led a team of 5 engineers in building an internal MLOps platform",
    ],
  },
  {
    id: 2,
    role: "AI/ML Engineer",
    company: "DataInnovate Labs",
    location: "Remote",
    period: "Jun 2022 — Dec 2023",
    description: "Built end-to-end ML systems for computer vision and natural language processing. Developed training pipelines and deployed models to production.",
    highlights: [
      "Developed a CNN-based medical image analysis system achieving 94% diagnostic accuracy",
      "Built real-time object detection pipeline processing 30 FPS video streams",
      "Created automated model retraining pipeline reducing deployment time by 80%",
    ],
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "WebSolutions Agency",
    location: "New York, NY",
    period: "Mar 2021 — May 2022",
    description: "Developed full-stack web applications with React frontends and Laravel backends. Integrated ML models into production web services.",
    highlights: [
      "Built interactive React dashboards for real-time data visualization",
      "Developed RESTful APIs serving ML model predictions at scale",
      "Implemented CI/CD pipelines reducing deployment failures by 90%",
    ],
  },
];

/* ═══════════════════════════════════════════
   PROJECTS
   ═══════════════════════════════════════════ */

export const projects = [
  {
    id: 1,
    title: "Virtuoso — AI Music Generation",
    description: "An end-to-end AI music generation platform leveraging Meta's MusicGen and custom fine-tuned models. Generates original compositions from text prompts and audio references.",
    tags: ["PyTorch", "MusicGen", "FastAPI", "React", "Docker", "AWS"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=Virtuoso",
    github: "https://github.com/ahmadalkhija/virtuoso",
    live: "https://virtuoso-ai.dev",
    category: "ai",
  },
  {
    id: 2,
    title: "LyricGen — GPT-2 Lyrics Generation",
    description: "Fine-tuned GPT-2 model on a large corpus of song lyrics to generate original, stylistically coherent lyrics. Built with PyTorch and deployed as a web API.",
    tags: ["PyTorch", "GPT-2", "Flask", "Transformers", "React"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=LyricGen",
    github: "https://github.com/ahmadalkhija/lyricgen",
    live: "https://lyricgen.dev",
    category: "ai",
  },
  {
    id: 3,
    title: "MedImage AI — Medical Image Analysis",
    description: "Deep learning system for automated medical image analysis using custom CNN architectures. Achieves 94% accuracy in diagnostic classification across multiple conditions.",
    tags: ["PyTorch", "CNN", "Computer Vision", "Flask", "React"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=MedImage",
    github: "https://github.com/ahmadalkhija/medimage-ai",
    live: null,
    category: "ai",
  },
  {
    id: 4,
    title: "HeartPredict — ML Health Risk Assessment",
    description: "Machine learning system for heart disease prediction using ensemble methods and deep learning. Features interactive risk factor analysis and visualization.",
    tags: ["Python", "Scikit-learn", "PyTorch", "FastAPI", "React"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=HeartPredict",
    github: "https://github.com/ahmadalkhija/heartpredict",
    live: null,
    category: "ml",
  },
  {
    id: 5,
    title: "Diffusion Studio — Image Generation Suite",
    description: "Comprehensive image generation platform built on diffusion models. Supports text-to-image, image-to-image, inpainting, and custom LoRA training.",
    tags: ["PyTorch", "Diffusion Models", "FastAPI", "React", "Docker"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=Diffusion+Studio",
    github: "https://github.com/ahmadalkhija/diffusion-studio",
    live: "https://diffusion-studio.dev",
    category: "ai",
  },
  {
    id: 6,
    title: "GAN Research — Generative Adversarial Networks",
    description: "Research implementation of advanced GAN architectures including DCGAN, StyleGAN, and conditional GANs. Includes training pipelines and experiment tracking.",
    tags: ["PyTorch", "GANs", "Computer Vision", "Jupyter", "Weights & Biases"],
    image: "https://placehold.co/1200x675/0F172A/14B8A6?text=GAN+Research",
    github: "https://github.com/ahmadalkhija/gan-research",
    live: null,
    category: "research",
  },
];

/* ═══════════════════════════════════════════
   EDUCATION
   ═══════════════════════════════════════════ */

export const education = [
  {
    id: 1,
    degree: "B.S. Computer Science",
    institution: "University of California, Berkeley",
    period: "2017 — 2021",
    description: "Focus on Artificial Intelligence and Machine Learning. Research assistant in the Berkeley AI Research (BAIR) lab.",
    highlights: [
      "Thesis: 'Efficient Diffusion Models for Conditional Image Generation'",
      "GPA: 3.85/4.0 — Dean's List",
      "Courses: Deep Learning, Computer Vision, NLP, Reinforcement Learning",
    ],
  },
  {
    id: 2,
    degree: "Deep Learning Specialization",
    institution: "deeplearning.ai — Stanford Online",
    period: "2021",
    description: "Comprehensive specialization covering neural networks, CNNs, sequence models, and structured ML projects.",
    highlights: [
      "5-course specialization by Andrew Ng",
      "Hands-on projects in TensorFlow and PyTorch",
      "Focus on practical deployment and best practices",
    ],
  },
  {
    id: 3,
    degree: "Generative AI with Diffusion Models",
    institution: "Hugging Face — DeepLearning.AI",
    period: "2023",
    description: "Advanced course on diffusion models including DDPMs, latent diffusion, and text-to-image systems.",
    highlights: [
      "Implemented DDPM, DDIM, and latent diffusion from scratch",
      "Fine-tuned Stable Diffusion models",
      "Built custom inference pipelines",
    ],
  },
];

/* ═══════════════════════════════════════════
   RESEARCH INTERESTS
   ═══════════════════════════════════════════ */

export const researchInterests = [
  {
    title: "Diffusion Models",
    description: "Exploring advanced sampling techniques, conditional generation, and efficient inference for diffusion-based generative models.",
    icon: FaImages,
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    title: "Generative AI",
    description: "Building systems that create — music, images, text, and code — with coherence, controllability, and creative intent.",
    icon: FaRobot,
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    title: "Large Language Models",
    description: "Investigating efficient fine-tuning, prompt engineering, and multimodal extensions of large language models.",
    icon: FaBrain,
    gradient: "from-purple-400 to-pink-500",
  },
  {
    title: "Computer Vision",
    description: "Advancing visual understanding through deep learning — from classification and detection to generation and 3D reconstruction.",
    icon: FaEye,
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    title: "Music Generation",
    description: "Applying transformer architectures and diffusion models to generate musically coherent and expressive compositions.",
    icon: FaMusic,
    gradient: "from-rose-400 to-orange-500",
  },
  {
    title: "Multimodal AI",
    description: "Connecting vision, language, and audio through unified architectures that understand and generate across modalities.",
    icon: FaProjectDiagram,
    gradient: "from-sky-400 to-blue-500",
  },
];

/* ═══════════════════════════════════════════
   ACHIEVEMENTS
   ═══════════════════════════════════════════ */

export const achievements = [
  {
    id: 1,
    title: "Best AI Innovation Award",
    organization: "TechCrunch Disrupt 2024",
    description: "Awarded for Virtuoso — an AI music generation platform that pushes the boundaries of creative AI.",
    icon: FaAward,
  },
  {
    id: 2,
    title: "First Place — AI Hackathon",
    organization: "NeurIPS 2023",
    description: "Won the generative AI track with a novel approach to few-shot image generation using diffusion models.",
    icon: FaAward,
  },
  {
    id: 3,
    title: "Published Research Paper",
    organization: "ICLR 2024",
    description: "Co-authored 'Efficient Conditional Diffusion Models' — a paper on accelerating diffusion model inference.",
    icon: FaGraduationCap,
  },
  {
    id: 4,
    title: "50+ Open Source Contributions",
    organization: "GitHub",
    description: "Active contributor to PyTorch, Hugging Face Transformers, and various generative AI repositories.",
    icon: FaCode,
  },
  {
    id: 5,
    title: "Deep Learning Specialization",
    organization: "deeplearning.ai — Stanford",
    description: "Completed 5-course specialization with hands-on projects in deep learning, CNNs, and sequence models.",
    icon: FaCertificate,
  },
];

/* ═══════════════════════════════════════════
   TIMELINE (About page)
   ═══════════════════════════════════════════ */

export const timeline = [
  {
    year: "2024",
    title: "Senior AI Engineer",
    subtitle: "Leading generative AI development",
    description: "Architecting diffusion model pipelines and leading ML platform development.",
  },
  {
    year: "2023",
    title: "Generative AI Research",
    subtitle: "Diffusion models & music generation",
    description: "Published research on efficient diffusion models. Built Virtuoso music platform.",
  },
  {
    year: "2022",
    title: "AI/ML Engineer",
    subtitle: "Computer vision & NLP systems",
    description: "Built medical image analysis systems and production ML pipelines.",
  },
  {
    year: "2021",
    title: "B.S. Computer Science",
    subtitle: "UC Berkeley — AI Focus",
    description: "Graduated with honors. Research at BAIR lab. Thesis on diffusion models.",
  },
  {
    year: "2020",
    title: "Started AI Journey",
    subtitle: "Deep learning & neural networks",
    description: "Began exploring deep learning. Built first CNN and GAN projects.",
  },
  {
    year: "2017",
    title: "Started University",
    subtitle: "Computer Science at UC Berkeley",
    description: "Began undergraduate studies with focus on mathematics and programming.",
  },
];

/* ═══════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════ */

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

/* ═══════════════════════════════════════════
   STATS
   ═══════════════════════════════════════════ */

export const stats = [
  { label: "Years Experience", value: "4+" },
  { label: "Projects Delivered", value: "20+" },
  { label: "Open Source Repos", value: "50+" },
  { label: "Research Papers", value: "3" },
];
