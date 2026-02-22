export type ApiError = {
  message: string;
};

export const toApiError = (err: unknown): ApiError => {
  if (err instanceof Error) {
    return { message: err.message };
  }

  return { message: 'Unknown error' };
};