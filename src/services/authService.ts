import type {
  LoginCredentials,
  AuthResponse,
} from '../types/auth'

const DEMO_EMAIL = 'student@example.com'
const DEMO_PASSWORD = 'TaskDemo123'
const DEMO_TOKEN = 'task-manager-demo-token'

export async function login(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 500)
  })

  const email = credentials.email.trim().toLowerCase()

  if (
    email !== DEMO_EMAIL ||
    credentials.password !== DEMO_PASSWORD
  ) {
    throw new Error('Incorrect email or password.')
  }

  return {
    token: DEMO_TOKEN,
  }
}

export function isValidToken(
  token: string | null
): boolean {
  return token === DEMO_TOKEN
}