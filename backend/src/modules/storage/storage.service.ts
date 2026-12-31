import { Injectable, Logger } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import * as fs from 'fs';
import * as path from 'path';
export interface StorageUploadResult {
  key: string;
  bucket?: string;
  size: number;
  provider: 'local' | 's3';
}

@Injectable()
export class StorageService {
  private readonly log = new Logger(StorageService.name);
  private s3: S3Client | null = null;
  private bucket: string;
  private readonly localDir: string;
  readonly provider: 'local' | 's3';

  constructor() {
    const endpoint = process.env.S3_ENDPOINT;
    const accessKey = process.env.S3_ACCESS_KEY;
    const secretKey = process.env.S3_SECRET_KEY;
    this.bucket = process.env.S3_BUCKET || 'apeiron-files';

    if (endpoint && accessKey && secretKey) {
      this.provider = 's3';
      this.s3 = new S3Client({
        endpoint,
        region: process.env.S3_REGION || 'us-east-1',
        credentials: { accessKeyId: accessKey, secretAccessKey: secretKey },
        forcePathStyle: true,
      });
      this.ensureBucket();
      this.log.log(`S3 storage configured → ${endpoint}/${this.bucket}`);
    } else {
      this.provider = 'local';
      this.localDir = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');
      if (!fs.existsSync(this.localDir)) {
        fs.mkdirSync(this.localDir, { recursive: true });
      }
      this.log.warn('S3 not configured, using local filesystem storage');
    }
  }

  private async ensureBucket(): Promise<void> {
    try {
      await this.s3!.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch {
      try {
        await this.s3!.send(new CreateBucketCommand({ Bucket: this.bucket }));
        this.log.log(`Bucket "${this.bucket}" created`);
      } catch (err: any) {
        this.log.warn(`Could not create bucket: ${err.message}`);
      }
    }
  }

  async upload(
    key: string,
    buffer: Buffer,
    contentType: string,
  ): Promise<StorageUploadResult> {
    if (this.provider === 's3') {
      await this.s3!.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: buffer,
          ContentType: contentType,
        }),
      );
      return { key, bucket: this.bucket, size: buffer.length, provider: 's3' };
    }

    const dir = path.dirname(path.join(this.localDir, key));
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(this.localDir, key), buffer);
    return { key, size: buffer.length, provider: 'local' };
  }

  async download(key: string): Promise<Buffer> {
    if (this.provider === 's3') {
      const resp = await this.s3!.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      const body = resp.Body;
      const chunks: Buffer[] = [];
      for await (const chunk of body as AsyncIterable<Buffer>) {
        chunks.push(Buffer.from(chunk));
      }
      return Buffer.concat(chunks);
    }

    const filePath = path.join(this.localDir, key);
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${key}`);
    }
    return fs.readFileSync(filePath);
  }

  async delete(key: string): Promise<void> {
    if (this.provider === 's3') {
      await this.s3!.send(
        new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      return;
    }

    const filePath = path.join(this.localDir, key);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }

  async getSignedUrl(key: string, expiresIn = 3600): Promise<string> {
    if (this.provider === 's3') {
      return getSignedUrl(
        this.s3!,
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
        { expiresIn },
      );
    }

    return `/api/attachments/file/${encodeURIComponent(key)}`;
  }

  buildKey(empresaId: string, filename: string): string {
    const date = new Date();
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    return `${empresaId}/${yyyy}/${mm}/${filename}`;
  }
}
