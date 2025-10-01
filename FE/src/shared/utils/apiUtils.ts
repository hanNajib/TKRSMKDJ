
export interface LaravelApiError {
  message: string;
  data?: any;
  errors?: Record<string, string[]>;
}

export const getErrorMessage = (error: any): string => {
  if (error.laravelMessage) {
    return error.laravelMessage;
  }
  
  if (error.response?.data?.errors) {
    const errors = error.response.data.errors;
    const firstField = Object.keys(errors)[0];
    return errors[firstField]?.[0] || 'Validation error occurred';
  }
  
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error.response?.status) {
    switch (error.response.status) {
      case 400:
        return 'Permintaan tidak valid';
      case 401:
        return 'Anda tidak memiliki akses';
      case 403:
        return 'Akses ditolak';
      case 404:
        return 'Data tidak ditemukan';
      case 422:
        return 'Data yang dikirim tidak valid';
      case 429:
        return 'Terlalu banyak permintaan, coba lagi nanti';
      case 500:
        return 'Terjadi kesalahan pada server';
      case 503:
        return 'Layanan sedang tidak tersedia';
      default:
        return `Terjadi kesalahan (${error.response.status})`;
    }
  }
  
  if (error.code === 'NETWORK_ERROR' || !error.response) {
    return 'Tidak dapat terhubung ke server';
  }
  
  return 'Terjadi kesalahan yang tidak diketahui';
};

export const getSuccessMessage = (response: any): string => {
  return response.data?.message || 'Operasi berhasil';
};

export const isSuccessResponse = (response: any): boolean => {
  return response.status >= 200 && response.status < 300;
};

export const formatValidationErrors = (errors: Record<string, string[]>): string[] => {
  const formattedErrors: string[] = [];
  
  Object.keys(errors).forEach(field => {
    errors[field].forEach(error => {
      formattedErrors.push(`${field}: ${error}`);
    });
  });
  
  return formattedErrors;
};
