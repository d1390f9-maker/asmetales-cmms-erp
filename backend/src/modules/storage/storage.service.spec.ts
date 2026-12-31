import * as fs from 'fs';
import * as path from 'path';
import { StorageService } from './storage.service';

const TEST_DIR = path.join(process.cwd(), 'test-uploads-' + process.pid);

describe('StorageService (local fallback)', () => {
  let service: StorageService;

  beforeAll(() => {
    delete process.env.S3_ENDPOINT;
    delete process.env.S3_ACCESS_KEY;
    delete process.env.S3_SECRET_KEY;
    process.env.UPLOAD_DIR = TEST_DIR;
    service = new StorageService();
  });

  afterAll(() => {
    fs.rmSync(TEST_DIR, { recursive: true, force: true });
  });

  it('reports local provider when S3 not configured', () => {
    expect(service.provider).toBe('local');
  });

  it('buildKey creates empresa/year/month/filename path', () => {
    const key = service.buildKey('abc-123', 'test.pdf');
    expect(key).toMatch(/^abc-123\/\d{4}\/\d{2}\/test\.pdf$/);
  });

  it('uploads and downloads a file locally', async () => {
    const buf = Buffer.from('hello storage');
    const key = service.buildKey('tenant1', 'doc.txt');
    const result = await service.upload(key, buf, 'text/plain');

    expect(result.provider).toBe('local');
    expect(result.size).toBe(buf.length);

    const downloaded = await service.download(key);
    expect(downloaded.toString()).toBe('hello storage');
  });

  it('deletes a file', async () => {
    const buf = Buffer.from('delete me');
    const key = service.buildKey('tenant1', 'todelete.txt');
    await service.upload(key, buf, 'text/plain');
    await service.delete(key);

    await expect(service.download(key)).rejects.toThrow(/not found/i);
  });

  it('getSignedUrl returns local API path', async () => {
    const url = await service.getSignedUrl('tenant1/2026/01/file.pdf');
    expect(url).toContain('/api/attachments/file/');
  });
});
