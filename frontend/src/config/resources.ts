export interface LearningResource {
  title: string;
  skill: string;
  url: string;
  type: string;
}

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    title: "Python Official Tutorial",
    skill: "python",
    url: "https://docs.python.org/3/tutorial/",
    type: "Documentation",
  },
  {
    title: "FastAPI Official Documentation",
    skill: "fastapi",
    url: "https://fastapi.tiangolo.com/",
    type: "Documentation",
  },
  {
    title: "SQLAlchemy 2.0 Tutorial",
    skill: "sql",
    url: "https://docs.sqlalchemy.org/en/20/tutorial/",
    type: "Guide",
  },
  {
    title: "PostgreSQL Official Docs",
    skill: "postgresql",
    url: "https://www.postgresql.org/docs/",
    type: "Documentation",
  },
  {
    title: "Docker Getting Started",
    skill: "docker",
    url: "https://docs.docker.com/get-started/",
    type: "Tutorial",
  },
  {
    title: "Kubernetes Basics",
    skill: "kubernetes",
    url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    type: "Tutorial",
  },
  {
    title: "PyTorch Tutorials",
    skill: "pytorch",
    url: "https://pytorch.org/tutorials/",
    type: "Hands-on",
  },
  {
    title: "React Official Docs",
    skill: "react",
    url: "https://react.dev/learn",
    type: "Documentation",
  },
  {
    title: "TypeScript Handbook",
    skill: "typescript",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    type: "Guide",
  },
  {
    title: "System Design Primer",
    skill: "system design",
    url: "https://github.com/donnemartin/system-design-primer",
    type: "Reference",
  },
];
