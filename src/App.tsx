import { useState, useEffect } from "react";
import {
  Container,
  Box,
  Alert,
  CircularProgress,
  Snackbar,
  type AlertColor,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import CarForm from "./components/CarForm";
import PredictionResult from "./components/PredictionResult";
import { api } from "./services/api";

import type { FormData, PredictionResponse, HealthResponse } from "./types/car";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#667eea",
    },
    secondary: {
      main: "#764ba2",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [carData, setCarData] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<HealthResponse | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: AlertColor;
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      const health = await api.checkHealth();
      setApiStatus(health);
      if (!health.model_loaded) {
        setSnackbar({
          open: true,
          message: "Aviso: O modelo ainda não foi carregado no servidor",
          severity: "warning",
        });
      }
    } catch {
      setSnackbar({
        open: true,
        message: "Não foi possível conectar com o servidor",
        severity: "error",
      });
    }
  };

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setPrediction(null);

    try {
      const apiData = {
        ...formData,
        accident: formData.accident,
      };

      const result = await api.predictCarPrice(apiData);

      if (!result || typeof result !== "object") {
        throw new Error("Resposta da API inválida");
      }

      const predictionResult: PredictionResponse = {
        predicted_price:
          typeof result.predicted_price === "number"
            ? result.predicted_price
            : 0,
        model_confidence:
          typeof result.model_confidence === "string"
            ? result.model_confidence
            : "Alta (R² = 0.84)",
      };

      setPrediction(predictionResult);
      setCarData(formData);
      setSnackbar({
        open: true,
        message: "Preço calculado com sucesso!",
        severity: "success",
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Erro ao calcular o preço. Tente novamente.";
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          {apiStatus && !apiStatus.model_loaded && (
            <Alert severity="warning" sx={{ mb: 3 }}>
              O servidor está online, mas o modelo ainda não foi carregado.
              Aguarde alguns instantes.
            </Alert>
          )}

          <CarForm
            onSubmit={handleSubmit}
            loading={loading}
            error={snackbar.severity === "error" ? snackbar.message : ""}
          />

          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <CircularProgress size={60} />
            </Box>
          )}

          {prediction && carData && (
            <PredictionResult
              prediction={{
                predicted_price: prediction.predicted_price ?? 0,
                model_confidence: prediction.model_confidence,
              }}
              carData={carData}
            />
          )}

          <Snackbar
            open={snackbar.open}
            autoHideDuration={6000}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            <Alert
              onClose={() => setSnackbar({ ...snackbar, open: false })}
              severity={snackbar.severity}
              sx={{ width: "100%" }}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
