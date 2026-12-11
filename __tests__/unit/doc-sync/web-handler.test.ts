import { describe, expect, it } from 'vitest';
import {
  handleWebRequest,
  type WebDeps,
  type WebResponse,
} from '../../../src/doc-sync/web-handler.js';
import { FULL_REPO_RESPONSE } from '../../fixtures/doc-sync.js';
import {
  failingFetch,
  fakeFetch,
  jsonResponse,
} from '../../fixtures/fake-fetch.js';

const NOW = new Date('2026-01-02T03:04:05Z');
const TOKEN = 'ghp_SuperSecretToken123';

function deps(
  fetch: WebDeps['fetch'] = fakeFetch(() => jsonResponse(FULL_REPO_RESPONSE)),
): WebDeps {
  return { fetch, now: () => NOW, token: TOKEN };
}

const post = (body: string, d: WebDeps = deps()): Promise<WebResponse> =>
  handleWebRequest('POST', '/api/preview', body, d);

describe('handleWebRequest', () => {
  it('serves the page at GET /', async () => {
    const res = await handleWebRequest('GET', '/', '', deps());
    expect(res.status).toBe(200);
    expect(res.contentType).toContain('text/html');
    expect(res.body).toContain('id="repo"');
  });

  it('returns 404 for unknown paths and 405 for wrong methods', async () => {
    expect((await handleWebRequest('GET', '/nope', '', deps())).status).toBe(
      404,
    );
    expect(
      (await handleWebRequest('GET', '/api/preview', '', deps())).status,
    ).toBe(405);
  });

  it('renders the metadata table for a valid repo', async () => {
    const res = await post('{"repo":"jsynowiec/node-typescript-boilerplate"}');
    expect(res.status).toBe(200);
    const { markdown } = JSON.parse(res.body) as { markdown: string };
    expect(markdown).toContain('| Field | Value |');
    expect(markdown).toContain('_Last synced: ');
  });

  it.each([
    ['not json', 'Request body must be JSON'],
    ['{}', 'Missing required field "repo"'],
    ['{"repo":42}', 'Missing required field "repo"'],
    ['{"repo":"no-slash"}', 'Invalid --repo'],
  ])(
    'rejects bad input %s with 400 and no network call',
    async (body, message) => {
      const fetch = fakeFetch(() => jsonResponse(FULL_REPO_RESPONSE));
      const res = await post(body, deps(fetch));
      expect(res.status).toBe(400);
      expect(JSON.parse(res.body).error).toContain(message);
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it('rejects oversized bodies with 413', async () => {
    const res = await post(JSON.stringify({ repo: 'a/'.padEnd(2000, 'b') }));
    expect(res.status).toBe(413);
  });

  it('maps a GitHub 404 to 502 without leaking the token', async () => {
    const res = await post(
      '{"repo":"o/r"}',
      deps(fakeFetch(() => jsonResponse({}, { status: 404 }))),
    );
    expect(res.status).toBe(502);
    expect(res.body).not.toContain(TOKEN);
  });

  it('maps unexpected failures to a generic 500', async () => {
    const res = await post(
      '{"repo":"o/r"}',
      deps(failingFetch(new TypeError(TOKEN))),
    );
    expect(res.status).toBeGreaterThanOrEqual(500);
    expect(res.body).not.toContain(TOKEN);
  });
});
