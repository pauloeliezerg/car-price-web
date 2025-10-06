export interface ModelInfo {
  model_type: string;
  pipeline_steps: string[];
  features_required: string[];
  note: string;
}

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
  predicted_price: number;
  model_confidence: string;
  model_type: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  model_type: string;
}
