export interface FormData {
  carMake: string;
  carModel: string;
  year: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  accident: string;
  features: string[];
}

export interface PredictionResponse {
  predicted_price?: number;
  model_confidence: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  model_version?: string;
}
