import { execSync } from 'child_process';
import * as path from 'path';

describe('Zero-code-per-client rule', () => {
  const ROOT = path.resolve(__dirname, '../..');
  const FORBIDDEN = ['asmetales', 'backhus', 'bacchus', 'veolia'];
  const ALLOWED_PATHS = [
    'migrations/',
    'appsheet-migration/',
    'plantillas/',
    'seed-data/',
    'database/seed',
    'no-client-names',
    'gate-b.spec',
    'node_modules/',
    '.git/',
    'CLAUDE.md',
    'AGENTS.md',
    'package-lock.json',
  ];

  it('source code must not contain client/manufacturer names', () => {
    const violations: string[] = [];

    for (const term of FORBIDDEN) {
      try {
        const result = execSync(
          `grep -rni "${term}" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" "${ROOT}/backend/src" "${ROOT}/frontend/app" "${ROOT}/frontend/components" "${ROOT}/frontend/lib" 2>/dev/null || true`,
          { encoding: 'utf-8' },
        );
        const lines = result.trim().split('\n').filter(Boolean);
        for (const line of lines) {
          const isAllowed = ALLOWED_PATHS.some((p) => line.includes(p));
          if (!isAllowed) {
            violations.push(line);
          }
        }
      } catch {
        // grep returns 1 when no matches — that's fine
      }
    }

    expect(violations).toEqual([]);
  });
});
