import React from 'react';

interface IconProps {
  className?: string;
}

export const VinylLogoIcon: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="34" r="28" fill="#151828" />
    <circle cx="32" cy="31" r="27" fill="#2A304C" stroke="#151828" strokeWidth="3.5" />
    <circle cx="32" cy="31" r="20" stroke="#454E75" strokeWidth="2" strokeDasharray="7 5" />
    <circle cx="32" cy="31" r="14" stroke="#3A4266" strokeWidth="1.5" />
    <circle cx="32" cy="31" r="11" fill="#FFBE2E" stroke="#151828" strokeWidth="2.5" />
    <circle cx="32" cy="31" r="3.8" fill="#151828" />
    <path d="M16 18C20 13 26 10 32 10" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const LofiNoteIcon: React.FC<IconProps> = ({ className = 'w-5 h-5 inline-block' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 20.5V7.2L22 4.5V17.5"
      stroke="#151828"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <ellipse cx="8.2" cy="21" rx="4.8" ry="3.6" fill="#151828" />
    <ellipse cx="19.2" cy="18" rx="4.8" ry="3.6" fill="#151828" />
    <path
      d="M11 20.5V7.2L22 4.5V17.5"
      stroke="#FFBE2E"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <ellipse cx="8.2" cy="21" rx="3.3" ry="2.3" fill="#FFBE2E" />
    <ellipse cx="19.2" cy="18" rx="3.3" ry="2.3" fill="#FFBE2E" />
    <ellipse cx="7.4" cy="20.2" rx="1.2" ry="0.7" fill="#FFF7D6" />
    <ellipse cx="18.4" cy="17.2" rx="1.2" ry="0.7" fill="#FFF7D6" />
    <path d="M11.8 9.6L21.2 7.3" stroke="#FFF3B0" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const RescueCloudIcon: React.FC<IconProps> = ({ className = 'w-5 h-5 inline-block' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M7.5 21H20C22.48 21 24.5 18.98 24.5 16.5C24.5 14.2 22.77 12.3 20.55 12.04C19.95 8.6 16.95 6 13.35 6C10.35 6 7.75 7.82 6.65 10.42C4.25 10.75 2.5 12.8 2.5 15.3C2.5 18.45 4.75 21 7.5 21Z"
      fill="#7DD3FC"
      stroke="#151828"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M9 11.5C10 9.5 12 8.5 14.2 8.8" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PauseBarsIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="5" y="4" width="5" height="16" rx="2.5" fill="currentColor" stroke="#151828" strokeWidth="1.5" />
    <rect x="14" y="4" width="5" height="16" rx="2.5" fill="currentColor" stroke="#151828" strokeWidth="1.5" />
  </svg>
);

export const EndlessModeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="31" height="31" rx="10" fill="#38BDF8" stroke="#151828" strokeWidth="2.5" />
    <path d="M18 8L24.5 17H20.5V26.5H15.5V17H11.5L18 8Z" fill="#FFFDF5" stroke="#151828" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const LevelsModeIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="31" height="31" rx="10" fill="#FFBE2E" stroke="#151828" strokeWidth="2.5" />
    <path
      d="M18 8.5L20.8 14.2L27 15.1L22.5 19.5L23.6 25.7L18 22.8L12.4 25.7L13.5 19.5L9 15.1L15.2 14.2L18 8.5Z"
      fill="#FFFDF5"
      stroke="#151828"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const EnergyShieldIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 3L23 6.5V13.8C23 19.2 19.1 23.3 14 25C8.9 23.3 5 19.2 5 13.8V6.5L14 3Z"
      fill="#38BDF8"
      stroke="#151828"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M14 8L18 13.5L14 19L10 13.5L14 8Z" fill="#E0F2FE" stroke="#151828" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const EspressoBoostIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 10H19V18C19 20.8 16.8 23 14 23H10C7.2 23 5 20.8 5 18V10Z"
      fill="#D97706"
      stroke="#151828"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path d="M19 12H21.5C22.9 12 24 13.1 24 14.5C24 15.9 22.9 17 21.5 17H19" stroke="#151828" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M13 12L10.5 16H13L11.5 20L15.5 15H13L14.5 12H13Z" fill="#FDE047" stroke="#151828" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M9 6.5C9 5 10 5 10 3.5M14 6.5C14 5 15 5 15 3.5" stroke="#FFCAD4" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MedalIcon: React.FC<{ rank: 1 | 2 | 3; className?: string }> = ({ rank, className = 'w-6 h-6' }) => {
  const fill = rank === 1 ? '#FFBE2E' : rank === 2 ? '#CBD5E1' : '#E58E58';
  const rim = rank === 1 ? '#FEF08A' : rank === 2 ? '#F8FAFC' : '#FDBA74';
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M9 3H19L16 11H12L9 3Z" fill="#FF7E6B" stroke="#151828" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="14" cy="17.5" r="7.5" fill={fill} stroke="#151828" strokeWidth="2.3" />
      <circle cx="14" cy="17.5" r="4.5" fill={rim} fillOpacity="0.45" />
      <text
        x="14"
        y="20.5"
        textAnchor="middle"
        fill="#151828"
        fontSize="9"
        fontWeight="900"
        fontFamily="Nunito, sans-serif"
      >
        {rank}
      </text>
    </svg>
  );
};

export const StarBadgeIcon: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4L12 2.5Z"
      fill={filled ? '#FFBE2E' : '#313859'}
      stroke="#151828"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const VkBadgeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="24" height="24" rx="7" fill="#0077FF" stroke="#151828" strokeWidth="2.2" />
    <path
      d="M7.5 10.5H10.2C10.4 13.8 11.7 15.3 12.8 15.6V10.5H15.2V13.4C16.3 13.2 17.4 11.9 17.8 10.5H20.3C20 12.2 18.8 13.6 17.9 14.2C18.8 14.7 20.1 15.8 20.6 18H17.9C17.4 16.5 16.4 15.4 15.2 15.3V18H14.8C10.5 18 8 15 7.5 10.5Z"
      fill="#FFFFFF"
    />
  </svg>
);
