import {
  BriefcaseBusiness,
  Folder,
  GraduationCap,
  HeartPulse,
  UserRound,
} from 'lucide-react'
import type { TaskCategory } from '../types/task'

// Shared icons keep workspace navigation and cards consistent.
export const categoryIcons = {
  University: GraduationCap,
  Work: BriefcaseBusiness,
  Personal: UserRound,
  Health: HeartPulse,
  Other: Folder,
} satisfies Record<TaskCategory, typeof Folder>
