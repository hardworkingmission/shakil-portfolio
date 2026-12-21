import type { ComponentType } from "react";
import { projectCollectionSchema } from "./project-schema";
export type { Project } from "./project-schema";
import Identity from "./projects/identity.mdx";
import Microservices from "./projects/microservices.mdx";
import Integrations from "./projects/integrations.mdx";
import GrammarFlow from "./projects/grammarflow.mdx";
import ContentApi from "./projects/content-api.mdx";

export const caseSections = [
  ["business-problem", "Business problem"],
  ["project-objectives", "Project objectives"],
  ["my-role", "My role"],
  ["technical-challenges", "Technical challenges"],
  ["solution-architecture", "Solution architecture"],
  ["technology-selection", "Technology selection"],
  ["implementation-approach", "Implementation approach"],
  ["security-considerations", "Security considerations"],
  ["engineering-trade-offs", "Engineering trade-offs"],
  ["testing-and-deployment", "Testing and deployment"],
  ["verified-outcomes", "Verified outcomes"],
  ["lessons-learned", "Lessons learned"],
] as const;

const content = [
  {
    slug: "enterprise-identity",
    title: "Enterprise Identity & Access Management",
    category: "IAM",
    status: "Professional work",
    image: "/images/identity.webp",
    stack: ["PingOne DaVinci", "IAM", "REST APIs"],
    flow: [
      "Application",
      "Identity orchestration",
      "Account lifecycle operations",
    ],
    featured: true,
    summary:
      "Authentication APIs and identity orchestration workflows for account creation, profile retrieval and account deletion.",
  },
  {
    slug: "microservices-transformation",
    title: "Microservices Architecture Transformation",
    category: "Backend",
    status: "Professional work",
    image: "/images/microservices.webp",
    stack: ["Microservices", "RabbitMQ", "REST APIs"],
    flow: ["Application service", "Message broker", "Worker service"],
    featured: true,
    summary:
      "A contribution to migrating an enterprise integration platform from a monolith to distributed services with asynchronous messaging.",
  },
  {
    slug: "enterprise-integrations",
    title: "Enterprise Integration Platform",
    category: "Backend",
    status: "Professional work",
    image: "/images/integrations.webp",
    stack: ["React", "REST APIs", "Keycloak", "Grafana"],
    flow: ["Business systems", "Integration services", "Workflow dashboard"],
    featured: true,
    summary:
      "Backend services and React interfaces for managing data synchronization across six external business systems.",
  },
  {
    slug: "grammarflow",
    title: "GrammarFlow",
    category: "Mobile",
    status: "Personal project",
    image: "/images/grammarflow.webp",
    stack: ["Flutter", "NestJS", "PostgreSQL", "AWS"],
    flow: ["Flutter app", "NestJS API", "PostgreSQL"],
    featured: true,
    summary:
      "An Android English grammar learning application with lessons, quizzes, authentication and progress tracking.",
  },
  {
    slug: "youtube-to-blog",
    title: "AI-Powered YouTube-to-Blog API",
    category: "AI",
    status: "Personal project",
    image: "/images/content-api.webp",
    stack: ["Python", "LLM APIs", "REST APIs"],
    flow: [
      "YouTube URL",
      "Transcript retrieval",
      "LLM generation",
      "Blog draft",
    ],
    featured: true,
    summary:
      "A Python API that retrieves video transcripts and generates blog drafts, titles and summaries with an LLM.",
  },
];

export const projects = projectCollectionSchema.parse(content);

const studies: Record<string, ComponentType> = {
  "enterprise-identity": Identity,
  "microservices-transformation": Microservices,
  "enterprise-integrations": Integrations,
  grammarflow: GrammarFlow,
  "youtube-to-blog": ContentApi,
};

export function getProject(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  return project ? { project, Study: studies[project.slug] } : undefined;
}
