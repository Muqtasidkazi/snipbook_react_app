import { z } from 'zod';

const environmentSchema = z.object({
  apiUrl: z.string().url(),
  appEnv: z.enum(['development', 'test', 'production']),
  dataSource: z.enum(['api', 'mock']),
});

export type AppEnvironment = z.infer<typeof environmentSchema>;

const defaults = {
  apiUrl: 'http://localhost:3000',
  appEnv: 'development',
  dataSource: 'api',
} as const;

export const environment: AppEnvironment = environmentSchema.parse({
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? defaults.apiUrl,
  appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? defaults.appEnv,
  dataSource: process.env.EXPO_PUBLIC_DATA_SOURCE ?? defaults.dataSource,
});
