export type ApiError = {
  code: string;
  message: string;
  requestId: string;
  status: number;
  details?: Record<string, unknown>;
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  requestId: string;
};

export type ApiFailure = {
  success: false;
  error: ApiError;
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;
