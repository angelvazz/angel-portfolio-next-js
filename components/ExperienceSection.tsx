"use client";

import React, { useState, useRef, useEffect } from "react";

interface ExperienceProject {
  name: string;
  achievements: string[];
}

interface Experience {
  title: string;
  company: string;
  dates: string;
  projects: ExperienceProject[];
}

const experiences: Experience[] = [
  {
    title: "Full Stack Developer",
    company: "Blue People",
    dates: "Nov 2025 – Aug 2026",
    projects: [
      {
        name: "Enterprise CRM — Invoice Tracking and Document Management",
        achievements: [
          "Built React and TypeScript invoice-tracking modules covering ownership, comments, and follow-up workflows, using TanStack Query to consume REST APIs.",
          "Developed C#/.NET REST endpoints on AWS Lambda with DynamoDB persistence, using Serverless Framework to define cloud infrastructure.",
          "Implemented role-based workflows and enterprise SSO/SAML with Amazon Cognito and Microsoft Entra ID; validated API endpoints with Bruno.",
        ],
      },
      {
        name: "Enterprise ERP — Project Operations and Logistics",
        achievements: [
          "Modernized invoicing, project activity, and truck-tracking workflows with Next.js and TypeScript, organizing ERP features into reusable modules.",
          "Built C# backend modules and ASP.NET Core Web APIs backed by SQL Server within Dockerized microservices deployed on AWS EC2.",
          "Reduced response times for selected APIs by approximately 50%, from 6 to 3 seconds, through bottleneck analysis and backend optimization.",
        ],
      },
    ],
  },
  {
    title: "Full Stack Developer",
    company: "AdvisoryCloud",
    dates: "Aug 2023 – Sep 2025",
    projects: [
      {
        name: "Private Professional Networking Platform",
        achievements: [
          "Designed a Next.js solution for 10,000+ public advisor profiles, generating SEO pages on demand and caching them in Amazon S3 to avoid full-site rebuilds and reduce subsequent load times.",
          "Integrated Google and Apple Calendar synchronization for advisors and companies, supporting event updates and subscriptions at event, company, and cross-company levels.",
          "Delivered React features and GraphQL schemas connecting application workflows to AWS Lambda functions within a fully serverless platform.",
          "Created Terraform modules to provision the AWS infrastructure supporting calendar integrations, profile generation, and backend services.",
        ],
      },
    ],
  },
  {
    title: "Software Engineer",
    company: "ORIGYN Foundation",
    dates: "Sep 2022 – Aug 2023",
    projects: [
      {
        name: "Digital Art Marketplace and Asset Management",
        achievements: [
          "Developed React and TypeScript marketplace features and Motoko backend APIs for purchasing and managing digital assets and tokens.",
        ],
      },
      {
        name: "Blockchain Asset Monitoring",
        achievements: [
          "Built a Terraform-provisioned AWS Lambda service to monitor blockchain-container balances and notify Slack with the IDs of containers requiring replenishment.",
          "Migrated the monitoring service to company-hosted Express.js and Docker, lowering AWS costs while preserving monitoring and Slack notifications.",
        ],
      },
    ],
  },
  {
    title: "Full Stack Developer",
    company: "B-MORE",
    dates: "Jan 2022 – Sep 2022",
    projects: [
      {
        name: "Supplier ERP Platform",
        achievements: [
          "Led frontend modernization of the supplier ERP, defining React feature boundaries, reusable component patterns, and integration standards to improve maintainability.",
          "Implemented C#/.NET application modules and ASP.NET Core Web APIs for supplier workflows, integrating React features and validating end-to-end functionality.",
          "Developed .NET Worker Services and console utilities for background processing and ERP initialization.",
          "Developed and tested applications in Azure Virtual Machine environments, collaborating with the architects responsible for infrastructure design and provisioning.",
          "Reviewed React code and mentored developers on component standards, documentation, and development best practices.",
        ],
      },
    ],
  },
  {
    title: "Full Stack Developer",
    company: "PideDirecto",
    dates: "Jan 2021 – Dec 2021",
    projects: [
      {
        name: "Restaurant Ordering and Delivery Applications",
        achievements: [
          "Customized and released 10+ white-label React Native restaurant applications to the Apple App Store and Google Play Store.",
          "Designed a custom React Native application architecture with Redux state management for a restaurant requiring an alternative to the white-label platform.",
          "Developed application features and integrated AWS Lambda APIs backed by DynamoDB within a serverless architecture.",
        ],
      },
    ],
  },
];

export const ExperienceSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        scrollContainerRef.current;
      const scrollableHeight = scrollHeight - clientHeight;

      let scrollPercentage = 0;
      if (scrollableHeight > 0) {
        scrollPercentage = (scrollTop / scrollableHeight) * 100;
      }

      const clampedPercentage = Math.min(100, Math.max(0, scrollPercentage));

      setScrollTop(clampedPercentage);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <>
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE y Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
      <section id="experiencia" className="py-20">
        <h2 className="text-4xl font-bold text-white mb-12">
          Professional Experience
        </h2>
        <div className="flex">
          <div className="relative w-8 flex-shrink-0">
            <div className="absolute top-0 left-1/2 w-0.5 h-full bg-gray-700 -translate-x-1/2"></div>
            <div
              className="absolute left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-800 -translate-x-1/2 transition-all duration-100 ease-linear"
              style={{ top: `calc(${scrollTop}% - 0.5rem)` }}
            ></div>
          </div>

          <div
            ref={scrollContainerRef}
            tabIndex={0}
            role="region"
            aria-label="Scrollable professional experience timeline"
            className="w-full max-h-[70vh] overflow-y-auto pl-8 pr-4 hide-scrollbar"
          >
            {experiences.map((exp) => (
              <div key={exp.company} className="mb-12">
                <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                <p className="text-lg font-semibold text-blue-400">
                  {exp.company}
                </p>
                <p className="text-sm text-gray-500 mb-4">{exp.dates}</p>
                {exp.projects.map((project) => (
                  <div key={project.name} className="mb-5">
                    <h4 className="mb-2 font-semibold text-gray-200">
                      {project.name}
                    </h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                      {project.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

