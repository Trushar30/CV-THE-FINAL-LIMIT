import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const DEV_JWT_ACCESS_DEFAULT = 'development_jwt_access_secret_at_least_16_chars';
const DEV_JWT_REFRESH_DEFAULT = 'development_jwt_refresh_secret_at_least_16_chars';
const DEV_VAULT_DEFAULT = 'development_ai_key_vault_secret_32chars_min';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().positive().default(5000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
  CORS_ORIGIN: z.string().optional(),
  TRUST_PROXY: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  COOKIE_SECURE: z.enum(['true', 'false']).optional(),
  COOKIE_SAME_SITE: z.enum(['strict', 'lax', 'none']).optional(),
  KEEP_ALIVE_URL: z
    .string()
    .optional()
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : undefined))
    .pipe(z.string().url().optional()),
  KEEP_ALIVE_INTERVAL_MS: z.coerce
    .number()
    .int()
    .min(60_000)
    .default(9 * 60 * 1000),
  MONGODB_URI: z
    .string()
    .min(1, 'MONGODB_URI is required')
    .default('mongodb://localhost:27017/corpverse'),
  RATE_LIMIT_WINDOW_MS: z.coerce
    .number()
    .positive()
    .default(15 * 60 * 1000),
  RATE_LIMIT_MAX: z.coerce.number().positive().default(100),
  JSON_BODY_LIMIT: z.string().default('2mb'),
  JWT_ACCESS_SECRET: z.string().min(16).default(DEV_JWT_ACCESS_DEFAULT),
  JWT_REFRESH_SECRET: z.string().min(16).default(DEV_JWT_REFRESH_DEFAULT),
  AI_KEY_VAULT_SECRET: z.string().min(16).default(DEV_VAULT_DEFAULT),
  GEMINI_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  GROQ_API_KEY: z.string().optional(),
  GROQ_RESUME_API_KEY: z.string().optional(),
  EMAIL_SERVICE_TYPE: z.enum(['console', 'smtp']).default('console'),
  EMAIL_FROM: z.string().default('CorpVerse <noreply@corpverse.com>'),
  APP_URL: z.string().default('http://localhost:5173'),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().positive().default(587),
  SMTP_SECURE: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(rawEnv: NodeJS.ProcessEnv): Env {
  const result = envSchema.safeParse(rawEnv);

  if (!result.success) {
    console.error('❌ Invalid environment variables:');
    for (const issue of result.error.issues) {
      console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
    }
    throw new Error('Environment validation failed');
  }

  if (result.data.NODE_ENV === 'production') {
    const insecure: string[] = [];
    if (result.data.JWT_ACCESS_SECRET === DEV_JWT_ACCESS_DEFAULT) insecure.push('JWT_ACCESS_SECRET');
    if (result.data.JWT_REFRESH_SECRET === DEV_JWT_REFRESH_DEFAULT) insecure.push('JWT_REFRESH_SECRET');
    if (result.data.AI_KEY_VAULT_SECRET === DEV_VAULT_DEFAULT) insecure.push('AI_KEY_VAULT_SECRET');
    if (insecure.length > 0) {
      throw new Error(
        `Production startup blocked: insecure default secrets detected for ${insecure.join(', ')}`
      );
    }
  }

  return result.data;
}

export function getAllowedOrigins(config: Pick<Env, 'CLIENT_ORIGIN' | 'CORS_ORIGIN'> = env): string[] {
  const raw = [config.CLIENT_ORIGIN, config.CORS_ORIGIN].filter(Boolean).join(',');
  const parsed = raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
  return Array.from(new Set(parsed));
}

export const env = validateEnv(process.env);
