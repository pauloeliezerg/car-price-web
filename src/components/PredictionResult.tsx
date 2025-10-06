// src/components/PredictionResult.tsx
import { Paper, Typography, Box, Chip, Divider } from "@mui/material";
import { CheckCircle, TrendingUp, Memory } from "@mui/icons-material";

interface CarData {
  carMake: string;
  carModel: string;
  year: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  features: string[];
}

interface Prediction {
  predicted_price: number;
  model_confidence: string;
  model_type: string; // ADICIONE AQUI
}

interface PredictionResultProps {
  prediction: Prediction | null;
  carData: CarData;
}

export default function PredictionResult({
  prediction,
  carData,
}: PredictionResultProps) {
  if (!prediction) return null;

  const formatPrice = (price: number) => {
    if (typeof price !== "number" || isNaN(price)) {
      return "Price unavailable";
    }

    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price);
    } catch {
      return `$${price.toFixed(2)}`;
    }
  };

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        maxWidth: 800,
        mx: "auto",
        mt: 4,
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <CheckCircle sx={{ fontSize: 40, mr: 2 }} />
        <Typography variant="h5">Avaliação Concluída</Typography>
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)", mb: 3 }} />

      <Box sx={{ textAlign: "center", py: 3 }}>
        <Typography variant="h6" sx={{ mb: 1, opacity: 0.9 }}>
          Preço Estimado
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            mb: 2,
          }}
        >
          {formatPrice(prediction.predicted_price)}
        </Typography>

        {/* ADICIONE OS CHIPS AQUI */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Chip
            icon={<TrendingUp />}
            label={`Confiança: ${prediction.model_confidence}`}
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              color: "white",
              fontWeight: "bold",
            }}
          />
          <Chip
            icon={<Memory />}
            label={`Modelo: ${prediction.model_type}`}
            sx={{
              bgcolor: "rgba(255,255,255,0.3)",
              color: "white",
              fontWeight: "bold",
            }}
          />
        </Box>
      </Box>

      {/* Resto do componente permanece igual */}
      <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)", my: 3 }} />

      <Box>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Detalhes do Veículo
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Modelo
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.carMake} {carData.carModel}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Ano
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.year}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Quilometragem
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.mileage.toLocaleString()} km
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Combustível
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.fuelType}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Transmissão
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.transmission}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Cor
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {carData.color}
            </Typography>
          </Box>
        </Box>

        {carData.features.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="caption"
              sx={{ opacity: 0.8, display: "block", mb: 1 }}
            >
              Características
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {carData.features.map((feature) => (
                <Chip
                  key={feature}
                  label={feature}
                  size="small"
                  sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
                />
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  );
}
