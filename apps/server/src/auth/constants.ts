import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';

let ephemeralSecret: string | undefined;

export function getJwtSecret(configService: ConfigService): string {
  const configuredSecret = configService.get<string>('JWT_SECRET');
  if (configuredSecret) {
    return configuredSecret;
  }

  if (!ephemeralSecret) {
    ephemeralSecret = randomBytes(32).toString('hex');
    new Logger('AuthConfig').warn(
      'JWT_SECRET is not set. Using an ephemeral random secret; issued tokens will be invalidated on restart.',
    );
  }

  return ephemeralSecret;
}
