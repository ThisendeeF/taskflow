import {
  BriefcaseBusiness,
  Folder,
  GraduationCap,
  HeartPulse,
  UserRound,
} from 'lucide-react'

// The five original spaces have distinct icons.
// Other is also the fallback icon for a custom space.
export const categoryIcons: Record<string, typeof Folder> = {
  University: GraduationCap,
  Work: BriefcaseBusiness,
  Personal: UserRound,
  Health: HeartPulse,
  Other: Folder,
}
