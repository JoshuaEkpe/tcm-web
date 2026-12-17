import { NavLink } from 'react-router-dom'
import { HomeIcon, SearchIcon, CalendarIcon, HeartIcon } from './Icons'
import './BottomNav.css'

const TABS = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Search', to: '/search', icon: SearchIcon },
  { label: 'Bookings', to: '/account', icon: CalendarIcon },
  { label: 'Saved', to: '/saved', icon: HeartIcon },
]

// Fixed tab bar for phones. It is hidden on bigger screens by BottomNav.css.
export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Mobile">
      {TABS.map(({ label, to, icon: TabIcon }) => (
        <NavLink key={label} to={to} end className="bottom-nav__tab">
          <TabIcon size={24} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
