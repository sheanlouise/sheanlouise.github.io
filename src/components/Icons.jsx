import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa6';

const map = { github: FaGithub, linkedin: FaLinkedinIn, facebook: FaFacebookF };

export function SocialIcon({ name, className }) {
  const Icon = map[name];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
}
