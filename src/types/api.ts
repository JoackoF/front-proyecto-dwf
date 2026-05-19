// Espejo de udb.edu.sv.dto.ApiResponse<T>
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string | null;
}

// Espejo de udb.edu.sv.dto.ErrorResponse
// JsonInclude.Include.NON_NULL en backend => 'errors' puede no venir
export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string>;
}
