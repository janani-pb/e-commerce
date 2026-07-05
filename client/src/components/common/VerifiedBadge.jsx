import { BadgeCheck } from 'lucide-react';

export default function VerifiedBadge({ size = 14 }) {
  return <BadgeCheck size={size} className="text-primary flex-shrink-0" fill="#E8F5E9" />;
}
