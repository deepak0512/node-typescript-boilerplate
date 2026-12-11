import { parseRepoRef } from './args.js';
import { DocSyncError, GitHubApiError, UsageError } from './errors.js';
import { fetchRepository } from './github-client.js';
import { renderSection } from './render.js';
import type { FetchLike } from './types.js';
import { PAGE_HTML } from './web-page.js';

export interface WebDeps {
  readonly fetch: FetchLike;
  readonly now: () => Date;
  readonly token: string | undefined;
}

export interface WebResponse {
  readonly status: number;
  readonly contentType: string;
  readonly body: string;
}

const MAX_BODY_BYTES = 1024;

function json(status: number, value: unknown): WebResponse {
  return {
    status,
    contentType: 'application/json; charset=utf-8',
    body: JSON.stringify(value),
  };
}

function statusFor(error: DocSyncError): number {
  if (error instanceof UsageError) return 400;
  if (error instanceof GitHubApiError) return 502;
  return 500;
}

function readRepoField(bodyText: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(bodyText);
  } catch {
    throw new UsageError('Request body must be JSON');
  }
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('repo' in parsed) ||
    typeof parsed.repo !== 'string'
  ) {
    throw new UsageError('Missing required field "repo"');
  }
  return parsed.repo;
}

/**
 * Pure request handler for the web UI: no sockets, no `process`. It reuses the CLI's validation,
 * GitHub client and renderer, and never writes files. Error messages are token-free by construction.
 */
export async function handleWebRequest(
  method: string,
  path: string,
  bodyText: string,
  deps: WebDeps,
): Promise<WebResponse> {
  if (method === 'GET' && path === '/') {
    return {
      status: 200,
      contentType: 'text/html; charset=utf-8',
      body: PAGE_HTML,
    };
  }
  if (path !== '/api/preview') {
    return json(404, { error: 'Not found' });
  }
  if (method !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }
  if (Buffer.byteLength(bodyText) > MAX_BODY_BYTES) {
    return json(413, { error: 'Request too large' });
  }
  try {
    const repo = parseRepoRef(readRepoField(bodyText));
    const meta = await fetchRepository(repo, deps);
    const markdown = renderSection(meta, { now: deps.now(), eol: '\n' });
    return json(200, { markdown });
  } catch (error: unknown) {
    if (error instanceof DocSyncError) {
      return json(statusFor(error), { error: error.message });
    }
    return json(500, { error: 'Unexpected internal error' });
  }
}
