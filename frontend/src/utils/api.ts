const DATA_ENDPOINT = import.meta.env.VITE_ENDPOINT;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';

type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>;

type QueryParams = Record<string, QueryValue>;

type ApiClientRequestOptions<TBody = unknown> = {
  baseUrl?: string;
  url: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  params?: QueryParams;
  body?: TBody;
  bodyParser?: <T = unknown>(res: Response) => T;
};

type ApiSuccessResponse<TData> = {
  ok: true;
  status: number;
  statusText: string;
  body: TData;
  headers: Headers;
  request: {
    url: string;
    method: HttpMethod;
    headers: Record<string, string>;
    params?: QueryParams;
    body?: unknown;
  };
  rawResponse: Response;
};

export type ResponseError = {
  type: 'network' | 'timeout' | 'http' | 'parse' | 'unknown';
  message: string;
  details?: unknown;
};

export type ApiErrorResponse = {
  ok: false;
  status: number;
  statusText: string;
  error: ResponseError;
  body?: unknown;
  headers?: Headers;
  request: {
    url: string;
    method: HttpMethod;
    headers: Record<string, string>;
    params?: QueryParams;
    body?: unknown;
  };
  rawResponse?: Response;
};

type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;

function buildUrl(
  baseUrl: string | undefined,
  path: string,
  params?: QueryParams,
): string {
  
  const url = new URL(path, baseUrl);

  if (!params) return url.toString();

  const normalizedParamsRecords = Object.fromEntries(
    Object.entries(params)
      .filter((param) => param[1] !== undefined)
      .map(([key, value]) => [key, String(value)]),
  );

  const searchParams = new URLSearchParams(normalizedParamsRecords);

  url.search = searchParams.toString();
  return url.toString();
}

function shouldSerializeJsonBody(body: unknown): boolean {
  if (body == null) return false;
  if (body instanceof FormData) return false;
  if (body instanceof URLSearchParams) return false;
  if (body instanceof Blob) return false;
  if (body instanceof ArrayBuffer) return false;
  return typeof body === 'object';
}

export async function apiClient<TResponse = unknown, TBody = unknown>(
  options: ApiClientRequestOptions<TBody>,
): Promise<ApiResponse<TResponse>> {
  const {
    baseUrl = DATA_ENDPOINT,
    url,
    method = 'GET',
    headers = {},
    params,
    body,
    bodyParser = (response: Response) => response.json(),
  } = options;

  const finalUrl = buildUrl(baseUrl, url, params);

  let requestBody: BodyInit | undefined;

  if (body !== undefined && body !== null) {
    if (shouldSerializeJsonBody(body)) {
      headers['Content-Type'] ??= 'application/json';
      requestBody = JSON.stringify(body);
    } else {
      requestBody = body as BodyInit;
    }
  }

  const requestInfo = {
    url: finalUrl,
    method,
    headers,
    params,
    body,
  };

  try {
    const response = await fetch(finalUrl, {
      method,
      headers,
      body: method === 'GET' || method === 'HEAD' ? undefined : requestBody,
    });

    let parsedBody: unknown;

    try {
      parsedBody = await bodyParser(response);
    } catch (error) {
      const parseError =
        typeof error === 'object' && error !== null && 'type' in error
          ? error
          : {
              type: 'parse',
              error,
            };

      return {
        ok: false,
        status: response.status,
        statusText: response.statusText,
        error: parseError as ApiErrorResponse['error'],
        headers: response.headers,
        request: requestInfo,
        rawResponse: response,
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        statusText: response.statusText,
        error: {
          type: 'http',
          message: `HTTP ${response.status} ${response.statusText}`,
          details: parsedBody,
        },
        body: parsedBody,
        headers: response.headers,
        request: requestInfo,
        rawResponse: response,
      };
    }

    return {
      ok: true,
      status: response.status,
      statusText: response.statusText,
      body: parsedBody as TResponse,
      headers: response.headers,
      request: requestInfo,
      rawResponse: response,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      statusText: 'Network Error',
      error: {
        type: 'network',
        message:
          error instanceof Error ? error.message : 'Unknown network error',
        details: error,
      },
      request: requestInfo,
    };
  }
}
