import { House, MagnifyingGlass, Compass, Books, User } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'

export default function MobileTabBar() {
  const items = [
    ['/','Home',House], ['/search','Search',MagnifyingGlass], ['/explore','Explore',Compass],
    ['/library','Library',Books], ['/profile','Profile',User],
  ] as const
  return (
    <nav className="mobile-tabs" aria-label="Mobile navigation">
      {items.map(([to,label,Icon]) => (
        <NavLink key={to} to={to} end={to === '/'}>
          <Icon size={21} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
