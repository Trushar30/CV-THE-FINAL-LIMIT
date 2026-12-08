import express, { type Express, type Request, type Response, type Router } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { env, getAllowedOrigins } from './config/env.js';
import { requestIdMiddleware } from './middleware/requestId.js';
import { sanitizeNoSql } from './middleware/sanitize.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { healthRouter } from './routes/health.routes.js';
import { authRouter } from './routes/auth.routes.js';
import { profileRouter } from './routes/profile.routes.js';
import { domainRouter } from './routes/domain.routes.js';
import { skillRouter } from './routes/skill.routes.js';
import { aiManagerRouter, createAIManagerRoutes } from './routes/aiManager.routes.js';
import type { AIManagerController } from './controllers/aiManager.controller.js';
import { adminRouter, createAdminRoutes } from './routes/admin.routes.js';
import type { AdminController } from './controllers/admin.controller.js';
import { companyRouter, jobRouter } from './routes/company.routes.js';
import { applicationRouter } from './routes/application.routes.js';
import { notificationRouter } from './routes/notification.routes.js';
import { employeeRouter } from './routes/employee.routes.js';
import { founderRouter } from './routes/founder.routes.js';
import { simulationRouter } from './routes/simulation.routes.js';
import { rankingRouter } from './routes/ranking.routes.js';
import { logger } from './utils/logger.js';
import { AppError } from './utils/errors.js';

export interface AppOptions {
  aiManagerController?: AIManagerController;
  adminController?: AdminController;
}

export function createApp(additionalRouter?: Router, options?: AppOptions): Express {
  const app = express();

  // Respect reverse proxy headers (Nginx, ALB, Render, Railway) in production
  if (env.NODE_ENV === 'production' || env.TRUST_PROXY) {
    app.set('trust proxy', 1);
  }

  // 1. Security Headers
  app.use(helmet());

  // 2. Cross-Origin Resource Sharing
  const devOrigins =
    env.NODE_ENV !== 'production'
      ? [
          'http://localhost:5173',
          'http://localhost:5174',
          'http://localhost:5175',
          'http://localhost:3000',
          'http://127.0.0.1:5173',
          'http://127.0.0.1:5174',
          'http://127.0.0.1:5175',
          'http://127.0.0.1:3000',
        ]
      : [];
  const allowedOrigins = Array.from(new Set([...getAllowedOrigins(env), ...devOrigins]));

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (
          allowedOrigins.includes(origin) ||
          (env.NODE_ENV === 'development' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))
        ) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      credentials: true,
    })
  );

  // 3. Request Identification
  app.use(requestIdMiddleware);

  // 4. Global Rate Limiter
  const globalLimiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => env.NODE_ENV === 'test', // Skip rate limiting during test runs
    handler: (_req: Request, _res: Response, next) => {
      next(AppError.rateLimitExceeded('Too many requests, please try again later'));
    },
  });
  app.use(globalLimiter);

  // 5. Body & Cookie Parsing with configured limits
  app.use(cookieParser());
  app.use(express.json({ limit: env.JSON_BODY_LIMIT }));
  app.use(express.urlencoded({ extended: true, limit: env.JSON_BODY_LIMIT }));

  // 5.1 NoSQL Injection Protection: Sanitize MongoDB operators from body, query, and params
  app.use(sanitizeNoSql);

  // 6. Request Logging
  app.use((req, _res, next) => {
    logger.debug(`[HTTP] ${req.method} ${req.path}`, {
      requestId: req.id,
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });
    next();
  });

  // 7. Base Routes
  app.use('/api', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/profile', profileRouter);
  app.use('/api/v1/profile', profileRouter);
  app.use('/api/domains', domainRouter);
  app.use('/api/v1/domains', domainRouter);
  app.use('/api/skills', skillRouter);
  app.use('/api/v1/skills', skillRouter);
  app.use('/api/companies', companyRouter);
  app.use('/api/v1/companies', companyRouter);
  app.use('/api/jobs', jobRouter);
  app.use('/api/v1/jobs', jobRouter);
  app.use('/api/applications', applicationRouter);
  app.use('/api/v1/applications', applicationRouter);
  app.use('/api/notifications', notificationRouter);
  app.use('/api/v1/notifications', notificationRouter);
  app.use('/api/employee', employeeRouter);
  app.use('/api/v1/employee', employeeRouter);
  app.use('/api/founder', founderRouter);
  app.use('/api/v1/founder', founderRouter);
  app.use('/api/founder/simulation', simulationRouter);
  app.use('/api/v1/founder/simulation', simulationRouter);
  app.use('/api/leaderboards', rankingRouter);
  app.use('/api/v1/leaderboards', rankingRouter);

  const activeAiManagerRouter = options?.aiManagerController
    ? createAIManagerRoutes(options.aiManagerController)
    : aiManagerRouter;

  app.use('/api/ai-manager', activeAiManagerRouter);
  app.use('/api/v1/ai-manager', activeAiManagerRouter);

  const activeAdminRouter = options?.adminController
    ? createAdminRoutes(options.adminController)
    : adminRouter;

  app.use('/api/admin', activeAdminRouter);
  app.use('/api/v1/admin', activeAdminRouter);
  if (additionalRouter) {
    app.use('/api', additionalRouter);
  }

  // Direct /health alias for container health checks
  app.get('/health', (_req: Request, res: Response) => {
    res.redirect(307, '/api/health');
  });

  // 8. 404 Route Handler
  app.use(notFoundHandler);

  // 9. Central Error Handler
  app.use(errorHandler);

  return app;
}
