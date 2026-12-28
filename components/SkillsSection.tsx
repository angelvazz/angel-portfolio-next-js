"use client";

import React, { useRef, useState, MouseEvent } from "react";
import Image from "next/image";

interface Skill {
  icon: string;
  name: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
  details: string;
}

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    skills: [
      { icon: "cs", name: "C#" },
      { icon: "dotnet", name: ".NET" },
      { icon: "nodejs", name: "Node.js" },
      { icon: "express", name: "Express.js" },
      { icon: "graphql", name: "GraphQL" },
    ],
    details:
      "ASP.NET Core Web API · REST APIs · LINQ · Worker Services · Console Apps · Motoko",
  },
  {
    title: "Frontend",
    skills: [
      { icon: "react", name: "React" },
      { icon: "ts", name: "TypeScript" },
      { icon: "nextjs", name: "Next.js" },
      { icon: "js", name: "JavaScript" },
      { icon: "redux", name: "Redux" },
      { icon: "html", name: "HTML" },
      { icon: "css", name: "CSS" },
      { icon: "tailwind", name: "Tailwind CSS" },
      { icon: "materialui", name: "Material UI" },
      { icon: "bootstrap", name: "Bootstrap" },
    ],
    details: "React Native · TanStack Query · Modular Frontend Architecture",
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { icon: "aws", name: "AWS" },
      { icon: "azure", name: "Azure" },
      { icon: "docker", name: "Docker" },
      { icon: "terraform", name: "Terraform" },
      { icon: "git", name: "Git" },
      { icon: "githubactions", name: "GitHub Actions" },
      { icon: "webpack", name: "Webpack" },
      { icon: "vite", name: "Vite" },
    ],
    details:
      "AWS Lambda · EC2 · S3 · Azure Virtual Machines · Azure App Service · Azure Functions · Serverless Framework · CI/CD",
  },
  {
    title: "Databases & Testing",
    skills: [
      { icon: "postgres", name: "PostgreSQL" },
      { icon: "mongodb", name: "MongoDB" },
      { icon: "dynamodb", name: "DynamoDB" },
      { icon: "jest", name: "Jest" },
    ],
    details: "Microsoft SQL Server · xUnit · NUnit · Bruno API Testing",
  },
];

const SkillIcon = ({
  skill,
  mousePosition,
}: {
  skill: Skill;
  mousePosition: { x: number; y: number } | null;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = (() => {
    if (!ref.current || mousePosition === null) return Infinity;
    const rect = ref.current.getBoundingClientRect();
    const iconCenterX = rect.left + rect.width / 2;
    const iconCenterY = rect.top + rect.height / 2;

    return Math.sqrt(
      Math.pow(mousePosition.x - iconCenterX, 2) +
        Math.pow(mousePosition.y - iconCenterY, 2)
    );
  })();

  const scale = distance < 100 ? 1 + ((100 - distance) / 100) * 0.55 : 1;

  return (
    <div className="flex w-[84px] flex-col items-center gap-2 text-center">
      <div
        ref={ref}
        className="flex h-16 items-center justify-center transition-transform duration-150 ease-out"
        style={{ transform: `scale(${scale})` }}
      >
        <Image
          src={`https://skillicons.dev/icons?i=${skill.icon}`}
          alt=""
          width={56}
          height={56}
          className="pointer-events-none"
        />
      </div>
      <span className="text-xs text-gray-300">{skill.name}</span>
    </div>
  );
};

export const SkillsSection = () => {
  const [mousePosition, setMousePosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleMouseLeave = () => {
    setMousePosition(null);
  };

  return (
    <section id="habilidades" className="py-20">
      <h2 className="text-5xl font-bold text-white mb-16 text-center">
        Skills &amp; Tools
      </h2>
      <div className="space-y-12">
        {skillGroups.map((group) => (
          <div key={group.title} className="text-center">
            <h3 className="mb-6 text-2xl font-semibold text-blue-400">
              {group.title}
            </h3>
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="flex flex-wrap gap-x-3 gap-y-6 justify-center items-start"
            >
              {group.skills.map((skill) => (
                <SkillIcon
                  key={skill.icon}
                  skill={skill}
                  mousePosition={mousePosition}
                />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {group.details}
            </p>
          </div>
        ))}
        <div className="text-center">
          <h3 className="mb-3 text-2xl font-semibold text-blue-400">
            Software Architecture &amp; Security
          </h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Clean Architecture · SOLID · Dependency Injection · Microservices ·
            Serverless Architecture · JWT · OAuth 2.0 · SSO/SAML
          </p>
        </div>
        <div className="text-center">
          <h3 className="mb-3 text-2xl font-semibold text-blue-400">
            AI-Assisted Development
          </h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Cursor · Claude Code
          </p>
        </div>
      </div>
    </section>
  );
};
