import {
  FaGithub,
  FaLinkedinIn,
  FaMedium,
  FaEnvelope,
} from 'react-icons/fa6';
import { facts } from './facts.js';

export const socials = [
  { label: 'GitHub',    href: facts.github,                      Icon: FaGithub },
  { label: 'LinkedIn',  href: facts.linkedin,                    Icon: FaLinkedinIn },
  { label: 'Medium',    href: 'https://medium.com/@teenytechtrek',              Icon: FaMedium },
  { label: 'Email',     href: `mailto:${facts.email}`,           Icon: FaEnvelope },
];
