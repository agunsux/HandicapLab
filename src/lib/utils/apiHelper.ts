import { NextResponse } from 'next/server';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T | null;
  error?: string | null;
  validationErrors?: Record<string, string[]>;
  request_id: string;
}

export class ApiHelper {
  /**
   * Normalizes any payload or error into a consistent api response shape.
   */
  public static response<T = any>(
    success: boolean,
    data: T | null = null,
    error: any = null,
    status: number = 200,
    validationErrors?: Record<string, string[]>,
    options: { spread?: boolean } = {}
  ): NextResponse {
    const requestId = `req_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
    const errMessage = error ? (error.message || String(error)) : null;
    
    const payload: Record<string, any> = {
      success,
      request_id: requestId
    };

    if (success) {
      if (options.spread && data && typeof data === 'object' && !Array.isArray(data)) {
        Object.assign(payload, data);
      } else {
        payload.data = data;
      }
    } else {
      payload.error = errMessage || 'Request failed';
      if (validationErrors) {
        payload.validationErrors = validationErrors;
      }
    }

    return NextResponse.json(payload, { status, headers: { 'Cache-Control': 'private, no-store, max-age=0' } });
  }

  /**
   * Executes a promise, racing it against a timeout limit.
   */
  public static async executeWithTimeout<T>(
    fn: () => Promise<T>,
    timeoutMs: number = 10000
  ): Promise<T> {
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('REQUEST_TIMEOUT')), timeoutMs)
    );
    return Promise.race([fn(), timeoutPromise]);
  }
}
