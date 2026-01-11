
import React from 'react';
import { 
  Code, 
  CircleDollarSign, 
  Smartphone, 
  Users, 
  Palette, 
  Film, 
  Mic2, 
  Cctv, 
  Video, 
  Bot 
} from 'lucide-react';

export const IconRenderer: React.FC<{ icon: string; className?: string }> = ({ icon, className }) => {
  switch (icon) {
    case 'code': return <Code className={className} />;
    case 'monetize': return <CircleDollarSign className={className} />;
    case 'app': return <Smartphone className={className} />;
    case 'users': return <Users className={className} />;
    case 'palette': return <Palette className={className} />;
    case 'motion': return <Film className={className} />;
    case 'mic': return <Mic2 className={className} />;
    case 'cctv': return <Cctv className={className} />;
    case 'video': return <Video className={className} />;
    case 'bot': return <Bot className={className} />;
    default: return <Code className={className} />;
  }
};
