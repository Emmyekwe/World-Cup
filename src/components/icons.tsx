import type { ReactNode } from 'react'
import { FaFutbol, FaStar, FaTrophy } from 'react-icons/fa'
import { HiChartBar, HiUsers } from 'react-icons/hi2'
import { IoFootball } from 'react-icons/io5'

export function TrophyIcon({ className = 'h-6 w-6 text-wc-gold' }: { className?: string }) {
  return <FaTrophy className={className} aria-hidden />
}

export function TeamsIcon({ className = 'h-5 w-5 text-wc-green' }: { className?: string }) {
  return <HiUsers className={className} aria-hidden />
}

export function GroupsIcon({ className = 'h-5 w-5 text-wc-green' }: { className?: string }) {
  return <HiChartBar className={className} aria-hidden />
}

export function MatchesIcon({ className = 'h-5 w-5 text-wc-green' }: { className?: string }) {
  return <FaFutbol className={className} aria-hidden />
}

export function GoalsIcon({ className = 'h-5 w-5 text-wc-green' }: { className?: string }) {
  return <IoFootball className={className} aria-hidden />
}

export function StarIcon({ className = 'h-5 w-5 text-wc-gold' }: { className?: string }) {
  return <FaStar className={className} aria-hidden />
}

export function GoalMarkerIcon({ className = 'mr-1 inline h-3.5 w-3.5 text-wc-green' }: { className?: string }) {
  return <FaFutbol className={className} aria-hidden />
}

export function EmptyGoalsIcon({ className = 'mx-auto h-12 w-12 text-gray-600' }: { className?: string }) {
  return <FaFutbol className={className} aria-hidden />
}

export const statIcons = {
  teams: <TeamsIcon />,
  groups: <GroupsIcon />,
  matches: <MatchesIcon />,
  goals: <GoalsIcon />,
  points: <StarIcon />,
} satisfies Record<string, ReactNode>
