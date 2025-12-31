import React from 'react';
import {
  Users,
  User,
  HelpCircle,
  Circle,

} from 'lucide-react';

import dashboardIcon from '../assets/icons/dashboard.png';
import pipelineIcon from '../assets/icons/pipeline.png';
import settingsIcon from '../assets/icons/settings.png';
import users from '../assets/icons/users.png';
import profile from '../assets/icons/profile.png';
import { PngIcon } from '../components/common/Icon/PngIcon';

type IconComponent = React.FC<{ size?: number }>;

export const ICON_MAP: Record<string, IconComponent> = {
  LayoutDashboard: ({ size }) => <PngIcon src={dashboardIcon} size={size} />,
  KanbanSquare: ({ size }) => <PngIcon src={pipelineIcon} size={size} />,
  Settings: ({ size }) => <PngIcon src={settingsIcon} size={size} />,
  users: ({ size }) => <PngIcon src={users} size={size} />,
  profile: ({ size }) => <PngIcon src={profile} size={size} />,
  Users,
  User,
  HelpCircle,

  default: Circle,
};
