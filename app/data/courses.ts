export type Course = {
  slug: string;
  title: string;
  subject: string;
  level: "Introductory" | "Intermediate" | "Advanced";
  weeks: number;
  summary: string;
  about: string[];
  modules: string[];
};

export const courses: Course[] = [
  {
    slug: "introduction-to-useless-knowledge",
    title: "Introduction to Useless Knowledge",
    subject: "Philosophy & Human Thought",
    level: "Introductory",
    weeks: 4,
    summary:
      "What makes knowledge useful, why we value it, and how to enjoy learning for its own sake.",
    about: [
      "Most of what we learn is justified by what it will do for us. This course asks what happens when we set that question aside.",
      "We read short texts on curiosity, play and the history of the idea of 'useful' knowledge, and practice following questions for no reason at all.",
    ],
    modules: [
      "Why we justify learning",
      "Curiosity as an end in itself",
      "A brief history of useful knowledge",
      "Practising pointless questions",
    ],
  },
  {
    slug: "the-hidden-mathematics-of-everyday-things",
    title: "The Hidden Mathematics of Everyday Things",
    subject: "Mathematics, Statistics & Probability",
    level: "Introductory",
    weeks: 6,
    summary:
      "Queues, lotteries, and seating charts: the surprisingly elegant mathematics behind ordinary life.",
    about: [
      "Waiting in line, choosing a lottery ticket, arranging a dinner table: each of these hides a small mathematical problem.",
      "No prior background is needed. Every idea is introduced through an everyday situation and then pushed a little further.",
    ],
    modules: [
      "Queues and waiting times",
      "Chance and the lottery",
      "Counting seating arrangements",
      "Averages that mislead",
      "Patterns in ordinary data",
      "Putting it together",
    ],
  },
  {
    slug: "how-persuasion-works",
    title: "How Persuasion Works",
    subject: "Marketing, Psychology & Persuasion",
    level: "Intermediate",
    weeks: 5,
    summary:
      "Framing, social proof, and repetition: how narratives move people, and how to notice when they do.",
    about: [
      "Advertisements, headlines and recommendations all try to change what we believe or want. This course maps the techniques they use.",
      "The goal is not cynicism but recognition: you will learn to see the mechanism behind a message while it is still working on you.",
    ],
    modules: [
      "Framing and reference points",
      "Social proof",
      "Repetition and familiarity",
      "Stories that carry arguments",
      "Noticing persuasion in the wild",
    ],
  },
  {
    slug: "the-economics-of-attention",
    title: "The Economics of Attention",
    subject: "Economics & Finance",
    level: "Intermediate",
    weeks: 6,
    summary:
      "Why scarce attention has a price, who pays it, and what markets do with it.",
    about: [
      "Attention is one of the few resources that everyone has in limited supply. This course treats it as a market good.",
      "We look at how media, platforms and advertisers compete for it, and what that competition does to the things competing for our time.",
    ],
    modules: [
      "Attention as a scarce good",
      "Who pays and who is paid",
      "Auctions for eyeballs",
      "Incentives and design",
      "Measuring what we notice",
      "Alternatives and trade-offs",
    ],
  },
  {
    slug: "color-and-the-visual-mind",
    title: "Color and the Visual Mind",
    subject: "Art, Design & Visual Culture",
    level: "Introductory",
    weeks: 4,
    summary:
      "Why the sky looks blue, why paintings look alive, and how the brain builds color from light.",
    about: [
      "Color is not simply out there in the world. It is constructed by the eye and the brain from light of different wavelengths.",
      "Using everyday observations and a few simple experiments, we follow color from physics to perception to art.",
    ],
    modules: [
      "What light is",
      "Why the sky is blue",
      "How the eye sees color",
      "Color in painting and design",
    ],
  },
  {
    slug: "machines-that-learn",
    title: "Machines That Learn",
    subject: "Computer Science & Artificial Intelligence",
    level: "Advanced",
    weeks: 8,
    summary:
      "From perceptrons to neural networks: how machines learn patterns, and where that learning fails.",
    about: [
      "This course builds a learning system step by step, from a single artificial neuron to a small neural network trained on real data.",
      "Basic programming and high-school algebra are assumed. We finish by studying the ways learned systems break, and why.",
    ],
    modules: [
      "Patterns and prediction",
      "The perceptron",
      "Gradient descent",
      "Neural networks from scratch",
      "Overfitting and generalization",
      "Where learning fails",
      "Building a small model",
      "Reflections on machine learning",
    ],
  },
];

export function findCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
