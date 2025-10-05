const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface ApiErrorData {
  detail?: string;
  [key: string]: unknown;
}

export class ApiError extends Error {
  status: number;
  data: ApiErrorData;

  constructor(message: string, status: number, data?: ApiErrorData) {
    super(message);
    this.status = status;
    this.data = data || {};
    this.name = "ApiError";
  }
}

interface CarData {
  carMake: string;
  carModel: string;
  year: string | number;
  mileage: string | number;
  fuelType: string;
  transmission: string;
  color: string;
  accident: string;
  features: string[];
}

interface PredictionResponse {
  prediction?: number;
  price?: number;
  [key: string]: unknown;
}

interface HealthResponse {
  status: string;
  model_loaded: boolean;
}

interface ModelInfoResponse {
  [key: string]: unknown;
}

export const api = {
  async predictCarPrice(carData: CarData): Promise<PredictionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          car_model: `${carData.carMake} ${carData.carModel}`,
          year: parseInt(carData.year.toString()),
          mileage: parseFloat(carData.mileage.toString()),
          fuel_type: carData.fuelType,
          transmission: carData.transmission,
          color: carData.color,
          accident: carData.accident,
          options_features: carData.features.join(", "),
        }),
      });

      if (!response.ok) {
        const errorData: ApiErrorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.detail || "Erro ao fazer predição",
          response.status,
          errorData,
        );
      }

      return (await response.json()) as PredictionResponse;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      const errorData: ApiErrorData = {
        detail:
          error instanceof Error ? error.message : "Unknown error occurred",
      };
      throw new ApiError("Erro de conexão com o servidor", 0, errorData);
    }
  },

  async checkHealth(): Promise<HealthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return (await response.json()) as HealthResponse;
    } catch (error) {
      const errorData: ApiErrorData = {
        detail:
          error instanceof Error ? error.message : "Unknown error occurred",
      };
      throw new ApiError("Erro ao buscar informações do modelo", 0, errorData);
    }
  },

  async getModelInfo(): Promise<ModelInfoResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/info`);
      return (await response.json()) as ModelInfoResponse;
    } catch (error) {
      const errorData: ApiErrorData = {
        detail:
          error instanceof Error ? error.message : "Unknown error occurred",
      };
      throw new ApiError("Erro ao buscar informações do modelo", 0, errorData);
    }
  },
};
