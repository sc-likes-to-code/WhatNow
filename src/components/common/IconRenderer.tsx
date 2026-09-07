import React from 'react';
import * as Icons from 'lucide-react';

interface IconRendererProps {
  name: string;
  className?: string;
}

export const IconRenderer: React.FC<IconRendererProps> = ({ name, className = 'w-5 h-5' }) => {
  // @ts-ignore
  const IconComponent = Icons[name] || Icons.AlertCircle;
  return <IconComponent className={className} />;
};
