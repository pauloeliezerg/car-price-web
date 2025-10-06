const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface CarPredictionRequest {
  car_model: string;
  year: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  accident: string;
  options_features: string;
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

export interface ModelInfo {
  model_type: string;
  pipeline_steps: string[];
  features_required: string[];
  note: string;
}

export const api = {
  async checkHealth(): Promise<HealthResponse> {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) throw new Error("API não disponível");
    return response.json();
  },

  async getModelInfo(): Promise<ModelInfo> {
    const response = await fetch(`${API_BASE_URL}/info`);
    if (!response.ok) throw new Error("Erro ao obter info do modelo");
    return response.json();
  },

  async predictCarPrice(
    data: CarPredictionRequest,
  ): Promise<PredictionResponse> {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || "Erro na predição");
    }

    return response.json();
  },
};
