import { BadgeCheck, BarChart3, Briefcase, Code2, Cpu, FileBadge, GraduationCap, Landmark, Megaphone, MonitorSmartphone, Table2, type LucideProps } from 'lucide-react'

const MAP = { BadgeCheck, BarChart3, Briefcase, Code2, Cpu, FileBadge, GraduationCap, Landmark, Megaphone, MonitorSmartphone, Table2 }
export type IconName = keyof typeof MAP

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = MAP[name as IconName] ?? BadgeCheck
  return <C {...props} />
}
