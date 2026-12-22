import { describe, expect, it } from 'bun:test';
import { chmod, mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dir, '../../..');
const values = { VERCEL_TOKEN: 'invented', VERCEL_ORG_ID: 'org', VERCEL_PROJECT_ID: 'project' };

/** Runs the script with a stand-in for `bunx` that only writes down its arguments: no test can deploy. */
const deploy = async (args: string[], env: Record<string, string>): Promise<{ code: number | null; calls: string[] }> => {
  const folder = await mkdtemp(path.join(root, 'node_modules/.deploy-test-'));
  const log = path.join(folder, 'calls');
  await Bun.write(log, '');
  await Bun.write(path.join(folder, 'bunx'), '#!/bin/sh\necho "$@" >> "$CALLS"\n');
  await chmod(path.join(folder, 'bunx'), 0o755);
  const { exitCode } = Bun.spawnSync(['bash', path.join(root, 'scripts/deploy.sh'), ...args], { env: { PATH: `${folder}:/usr/bin:/bin`, CALLS: log, ...env } });
  const calls = (await Bun.file(log).text()).split('\n').filter(Boolean);
  await rm(folder, { recursive: true });
  return { code: exitCode, calls: calls.map((call) => call.replace(/^vercel@\S+ /, '').replace(' --token=invented', '')) };
};

const workflow = Bun.YAML.parse(await Bun.file(path.join(root, '.github/workflows/ci.yml')).text()) as {
  jobs: Record<string, { if?: string; needs?: string; environment?: string }>;
};
const jobs = new Map(Object.entries(workflow.jobs));
const conditionsOf = (job: string): string[] => (jobs.get(job)?.if ?? '').split(' && ').sort();

describe('sending the site to Vercel', () => {
  it('sends a preview, and production only when asked', async () => {
    expect(await deploy(['preview'], values)).toEqual({ code: 0, calls: ['pull --yes --environment=preview', 'build', 'deploy --prebuilt'] });
    expect(await deploy(['production'], values)).toEqual({ code: 0, calls: ['pull --yes --environment=production', 'build --prod', 'deploy --prebuilt --prod'] });
  });

  it.each(Object.keys(values))('stops before the first call when %s is missing', async (name) => {
    expect(await deploy(['production'], { ...values, [name]: '' })).toEqual({ code: 2, calls: [] });
  });

  it('stops when the target is missing or not known', async () => {
    expect(await deploy([], values)).toEqual({ code: 2, calls: [] });
    expect(await deploy(['prod'], values)).toEqual({ code: 2, calls: [] });
  });
});

describe('when CI may deploy', () => {
  it('makes a preview only for a person who works in this repository: a fork and Dependabot get no secret', () => {
    expect(conditionsOf('preview')).toEqual([
      "github.actor != 'dependabot[bot]'",
      'github.event.pull_request.head.repo.full_name == github.repository',
      "github.event.pull_request.user.login != 'dependabot[bot]'",
      "github.event_name == 'pull_request'",
      "vars.DEPLOY_ENABLED == 'true'",
    ]);
  });

  it('goes to production only from a push to main', () => {
    expect(conditionsOf('production')).toEqual(["github.event_name == 'push'", "github.ref == 'refs/heads/main'", "vars.DEPLOY_ENABLED == 'true'"]);
  });

  it('waits for the gates, and takes the secret from an environment that the owner can restrict', () => {
    expect([jobs.get('preview'), jobs.get('production')]).toMatchObject([
      { needs: 'gates', environment: 'preview' },
      { needs: 'gates', environment: 'production' },
    ]);
  });
});
