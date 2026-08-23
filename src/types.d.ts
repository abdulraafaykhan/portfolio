import type { ComponentType } from 'react';

export type IconComponent = ComponentType<{ className?: string }>;

export type LinkItem = {
  title: string;
  url: string;
  icon: IconComponent;
};

export type TagSpec = {
  short: string;
  color: string;
  textDark?: boolean;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  preview?: string;
  image: string;
};

export type Job = {
  title: string;
  start: string;
  end: string;
  description: string[];
};

export type Company = {
  company: string;
  link: string;
  badges: string[];
  jobs: Job[];
};

export type Program = Job;

export type Institution = {
  institution: string;
  link?: string;
  badges: string[];
  programs: Program[];
};

export type Certification = {
  name: string;
  issuer: string;
};
