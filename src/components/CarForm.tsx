import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Autocomplete,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Typography,
  Chip,
  OutlinedInput,
  Alert,
  Paper,
  Grid,
  FormHelperText,
} from "@mui/material";
import { DirectionsCar, AttachMoney } from "@mui/icons-material";
import {
  CAR_MAKES,
  CAR_MODELS_BY_MAKE,
  FUEL_TYPES,
  COLORS,
  TRANSMISSIONS,
  ACCIDENT_OPTIONS,
  FEATURES,
  YEAR_RANGE,
  MILEAGE_RANGE,
} from "../constants/carData";

import type { FormData } from "../types/car";

interface CarFormProps {
  onSubmit: (formData: FormData) => void;
  loading: boolean;
  error: string | null;
}

interface Errors {
  carMake?: string;
  carModel?: string;
  year?: string;
  mileage?: string;
  fuelType?: string;
  transmission?: string;
  color?: string;
  [key: string]: string | undefined;
}

export default function CarForm({ onSubmit, loading, error }: CarFormProps) {
  const [formData, setFormData] = useState<FormData>({
    carMake: "",
    carModel: "",
    year: 2020,
    mileage: 50000,
    fuelType: "",
    transmission: "",
    color: "",
    accident: "No",
    features: [],
  });

  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (formData.carMake) {
      setAvailableModels(CAR_MODELS_BY_MAKE[formData.carMake] || []);
      // Reset model if make changed
      if (!CAR_MODELS_BY_MAKE[formData.carMake]?.includes(formData.carModel)) {
        setFormData((prev) => ({ ...prev, carModel: "" }));
      }
    } else {
      setAvailableModels([]);
    }
  }, [formData.carMake, formData.carModel]);

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.carMake) newErrors.carMake = "Selecione a marca";
    if (!formData.carModel) newErrors.carModel = "Selecione o modelo";
    if (!formData.fuelType) newErrors.fuelType = "Selecione o combustível";
    if (!formData.transmission)
      newErrors.transmission = "Selecione a transmissão";
    if (!formData.color) newErrors.color = "Selecione a cor";

    if (formData.year < YEAR_RANGE.min || formData.year > YEAR_RANGE.max) {
      newErrors.year = `Ano deve estar entre ${YEAR_RANGE.min} e ${YEAR_RANGE.max}`;
    }

    if (
      formData.mileage < MILEAGE_RANGE.min ||
      formData.mileage > MILEAGE_RANGE.max
    ) {
      newErrors.mileage = `Quilometragem deve estar entre ${MILEAGE_RANGE.min.toLocaleString()} e ${MILEAGE_RANGE.max.toLocaleString()}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    field: keyof FormData,
    value: string | number | string[],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: "auto" }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <DirectionsCar sx={{ fontSize: 40, mr: 2, color: "primary.main" }} />
        <Typography variant="h4" component="h1">
          Avaliação de Veículo
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Marca e Modelo */}
          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={CAR_MAKES}
              value={formData.carMake}
              onChange={(_, value) => handleChange("carMake", value || "")}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Marca *"
                  error={!!errors.carMake}
                  helperText={errors.carMake}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={availableModels}
              value={formData.carModel}
              onChange={(_, value) => handleChange("carModel", value || "")}
              disabled={!formData.carMake}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Modelo *"
                  error={!!errors.carModel}
                  helperText={errors.carModel || "Selecione a marca primeiro"}
                />
              )}
            />
          </Grid>

          {/* Ano */}
          <Grid item xs={12}>
            <Typography gutterBottom>Ano: {formData.year}</Typography>
            <Slider
              value={formData.year}
              onChange={(_, value) => handleChange("year", value as number)}
              min={YEAR_RANGE.min}
              max={YEAR_RANGE.max}
              marks={[
                { value: YEAR_RANGE.min, label: YEAR_RANGE.min },
                { value: YEAR_RANGE.max, label: YEAR_RANGE.max },
              ]}
              valueLabelDisplay="auto"
            />
            {errors.year && (
              <FormHelperText error>{errors.year}</FormHelperText>
            )}
          </Grid>

          {/* Quilometragem */}
          <Grid item xs={12}>
            <Typography gutterBottom>
              Quilometragem: {formData.mileage.toLocaleString()} km
            </Typography>
            <Slider
              value={formData.mileage}
              onChange={(_, value) => handleChange("mileage", value as number)}
              min={MILEAGE_RANGE.min}
              max={MILEAGE_RANGE.max}
              step={1000}
              marks={[
                {
                  value: MILEAGE_RANGE.min,
                  label: `${(MILEAGE_RANGE.min / 1000).toFixed(0)}k`,
                },
                {
                  value: MILEAGE_RANGE.max,
                  label: `${(MILEAGE_RANGE.max / 1000).toFixed(0)}k`,
                },
              ]}
              valueLabelDisplay="auto"
              valueLabelFormat={(value) => `${(value / 1000).toFixed(0)}k km`}
            />
            {errors.mileage && (
              <FormHelperText error>{errors.mileage}</FormHelperText>
            )}
          </Grid>

          {/* Combustível e Transmissão */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.fuelType}>
              <InputLabel>Combustível *</InputLabel>
              <Select
                value={formData.fuelType}
                label="Combustível *"
                onChange={(e) => handleChange("fuelType", e.target.value)}
              >
                {FUEL_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
              {errors.fuelType && (
                <FormHelperText>{errors.fuelType}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.transmission}>
              <InputLabel>Transmissão *</InputLabel>
              <Select
                value={formData.transmission}
                label="Transmissão *"
                onChange={(e) => handleChange("transmission", e.target.value)}
              >
                {TRANSMISSIONS.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
              {errors.transmission && (
                <FormHelperText>{errors.transmission}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* Cor e Acidente */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.color}>
              <InputLabel>Cor *</InputLabel>
              <Select
                value={formData.color}
                label="Cor *"
                onChange={(e) => handleChange("color", e.target.value)}
              >
                {COLORS.map((color) => (
                  <MenuItem key={color} value={color}>
                    {color}
                  </MenuItem>
                ))}
              </Select>
              {errors.color && <FormHelperText>{errors.color}</FormHelperText>}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Histórico de Acidentes</InputLabel>
              <Select
                value={formData.accident}
                label="Histórico de Acidentes"
                onChange={(e) => handleChange("accident", e.target.value)}
              >
                {ACCIDENT_OPTIONS.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option === "Yes" ? "Yes" : "No"}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Features */}
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Características Adicionais</InputLabel>
              <Select
                multiple
                value={formData.features}
                onChange={(e) => handleChange("features", e.target.value)}
                input={<OutlinedInput label="Características Adicionais" />}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip key={value} label={value} size="small" />
                    ))}
                  </Box>
                )}
              >
                {FEATURES.map((feature) => (
                  <MenuItem key={feature} value={feature}>
                    {feature}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading}
              startIcon={<AttachMoney />}
              sx={{ py: 1.5, fontSize: "1.1rem" }}
            >
              {loading ? "Calculando..." : "Calcular Preço"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}
