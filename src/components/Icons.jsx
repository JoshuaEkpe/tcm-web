// Small inline SVG icons. All of them take a size and use the current text colour.

function Icon({ size = 16, children, fill = 'none', strokeWidth = 1.8 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const PinIcon = (p) => (
  <Icon {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
)

export const StoreIcon = (p) => (
  <Icon {...p}>
    <path d="M3 9l1.5-5h15L21 9M3 9h18a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 12v8h14v-8" />
  </Icon>
)

export const UserIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </Icon>
)

export const ChevronDownIcon = (p) => (
  <Icon strokeWidth={2.2} {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
)

export const ArrowRightIcon = (p) => (
  <Icon strokeWidth={2.2} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const ArrowUpRightIcon = (p) => (
  <Icon {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
)

export const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
)

export const HomeIcon = (p) => (
  <Icon {...p}>
    <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10" />
  </Icon>
)

export const CalendarIcon = (p) => (
  <Icon {...p}>
    <rect x="4" y="5" width="16" height="16" rx="2" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </Icon>
)

export const HeartIcon = (p) => (
  <Icon {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
  </Icon>
)

export const AtIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </Icon>
)

export const InstagramIcon = (p) => (
  <Icon {...p}>
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </Icon>
)

export const CheckIcon = (p) => (
  <Icon strokeWidth={2.4} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
)

export const ShieldIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </Icon>
)

export const ChatIcon = (p) => (
  <Icon {...p}>
    <path d="M4 5h16v11H9l-5 4V5z" />
  </Icon>
)

export const ArrowLeftIcon = (p) => (
  <Icon strokeWidth={2.2} {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Icon>
)
export const ArrowRightChevron = (p) => (
  <Icon strokeWidth={2.2} {...p}>
    <path d="M9 5l7 7-7 7" />
  </Icon>
)
export const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
)
export const FlameIcon = (p) => (
  <Icon fill="currentColor" strokeWidth={0} {...p}>
    <path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" />
  </Icon>
)
export const QuoteIcon = (p) => (
  <Icon strokeWidth={2} {...p}>
    <path d="M10 8c-3 0-5 2-5 5v4h5v-5H7M20 8c-3 0-5 2-5 5v4h5v-5h-3" />
  </Icon>
)
export const BagIcon = (p) => (<Icon {...p}><path d="M6 8h12l1 12H5L6 8z" /><path d="M9 8a3 3 0 0 1 6 0" /></Icon>)
export const SparkleIcon = (p) => (<Icon {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" /></Icon>)
export const HeadphonesIcon = (p) => (<Icon {...p}><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></Icon>)
export const BuildingIcon = (p) => (<Icon {...p}><rect x="5" y="3" width="10" height="18" rx="1" /><path d="M15 9h4v12h-4M8 7h4M8 11h4M8 15h4" /></Icon>)
export const UsersIcon = (p) => (<Icon {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.3c2 .8 3 2.7 3 5.7" /></Icon>)

export const TagIcon = (p) => (<Icon {...p}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.2" /></Icon>)
export const BoxIcon = (p) => (<Icon {...p}><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" /></Icon>)
export const CheckCircleIcon = (p) => (<Icon {...p}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 3 3 5-6" /></Icon>)
export const ShieldOutlineIcon = (p) => (<Icon {...p}><path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3z" /></Icon>)
export const CalendarCheckIcon = (p) => (<Icon {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" /></Icon>)
export const FileCheckIcon = (p) => (<Icon {...p}><path d="M6 3h8l4 4v14H6V3z" /><path d="m9 14 2 2 4-4" /></Icon>)
export const UserCheckIcon = (p) => (<Icon {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6 1.6 0 3 .6 4 1.6M15.5 17l2 2 3.5-4" /></Icon>)

export const FilterIcon = (p) => (<Icon {...p}><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></Icon>)

export const PhoneIcon = (p) => (<Icon {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon>)
export const ShareIcon = (p) => (<Icon {...p}><circle cx="6" cy="12" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="17" cy="18" r="2.5" /><path d="m8.2 10.8 6.6-3.6M8.2 13.2l6.6 3.6" /></Icon>)
export const MinusIcon = (p) => (<Icon strokeWidth={2.2} {...p}><path d="M5 12h14" /></Icon>)
export const PlusIcon = (p) => (<Icon strokeWidth={2.2} {...p}><path d="M12 5v14M5 12h14" /></Icon>)

export const XIcon = (p) => (<Icon strokeWidth={2.2} {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>)

// Filled shapes
export function StarIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.5l-5.8 3.1 1.1-6.4L2.6 9.6l6.5-.9L12 2.8z" />
    </svg>
  )
}

// The blue verified tick next to a business name
export function VerifiedIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Verified business" role="img">
      <circle cx="12" cy="12" r="11" fill="#1750EB" />
      <path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const MenuIcon = (p) => (<Icon strokeWidth={2.2} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>)
