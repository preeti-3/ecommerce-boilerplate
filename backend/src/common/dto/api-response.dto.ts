export class ApiResponseDto<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };

  constructor(success: boolean, message: string, data?: T, error?: string, meta?: any) {
    this.success = success;
    this.message = message;
    if (data) this.data = data;
    if (error) this.error = error;
    if (meta) this.meta = meta;
  }

  static success<T>(data: T, message: string = 'Success', meta?: any): ApiResponseDto<T> {
    return new ApiResponseDto(true, message, data, undefined, meta);
  }

  static error(message: string, error?: string): ApiResponseDto<null> {
    return new ApiResponseDto(false, message, undefined, error);
  }
}
