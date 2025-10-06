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
  Alert,
  Paper,
  Grid,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  FormGroup,
  FormLabel,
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

    if (!formData.carMake) newErrors.carMake = "Please select a make";
    if (!formData.carModel) newErrors.carModel = "Please select a model";
    if (!formData.fuelType) newErrors.fuelType = "Please select fuel type";
    if (!formData.transmission)
      newErrors.transmission = "Please select transmission";
    if (!formData.color) newErrors.color = "Please select a color";

    if (formData.year < YEAR_RANGE.min || formData.year > YEAR_RANGE.max) {
      newErrors.year = `Year must be between ${YEAR_RANGE.min} and ${YEAR_RANGE.max}`;
    }

    if (
      formData.mileage < MILEAGE_RANGE.min ||
      formData.mileage > MILEAGE_RANGE.max
    ) {
      newErrors.mileage = `Mileage must be between ${MILEAGE_RANGE.min.toLocaleString()} and ${MILEAGE_RANGE.max.toLocaleString()}`;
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

  const handleFeatureToggle = (feature: string) => {
    const newFeatures = formData.features.includes(feature)
      ? formData.features.filter((f) => f !== feature)
      : [...formData.features, feature];
    handleChange("features", newFeatures);
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: "auto" }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <DirectionsCar sx={{ fontSize: 40, mr: 2, color: "primary.main" }} />
        <Typography variant="h4" component="h1">
          Vehicle Valuation
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Make and Model */}
          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={CAR_MAKES}
              value={formData.carMake}
              onChange={(_, value) => handleChange("carMake", value || "")}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Make *"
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
                  label="Model *"
                  error={!!errors.carModel}
                  helperText={errors.carModel || "Select make first"}
                />
              )}
            />
          </Grid>

          {/* Year */}
          <Grid item xs={12}>
            <Typography gutterBottom>Year: {formData.year}</Typography>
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

          {/* Mileage */}
          <Grid item xs={12}>
            <Typography gutterBottom>
              Mileage: {formData.mileage.toLocaleString()} km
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

          {/* Fuel Type and Transmission */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.fuelType}>
              <InputLabel>Fuel Type *</InputLabel>
              <Select
                value={formData.fuelType}
                label="Fuel Type *"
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
              <InputLabel>Transmission *</InputLabel>
              <Select
                value={formData.transmission}
                label="Transmission *"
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

          {/* Color and Accident History */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.color}>
              <InputLabel>Color *</InputLabel>
              <Select
                value={formData.color}
                label="Color *"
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
              <InputLabel>Accident History</InputLabel>
              <Select
                value={formData.accident}
                label="Accident History"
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

          {/* Features with Checkboxes */}
          <Grid item xs={12}>
            <FormControl component="fieldset" fullWidth>
              <FormLabel component="legend" sx={{ mb: 1 }}>
                Additional Features
              </FormLabel>
              <Paper
                variant="outlined"
                sx={{ p: 2, maxHeight: 300, overflow: "auto" }}
              >
                <FormGroup>
                  <Grid container spacing={1}>
                    {FEATURES.map((feature) => (
                      <Grid item xs={12} sm={6} md={4} key={feature}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.features.includes(feature)}
                              onChange={() => handleFeatureToggle(feature)}
                            />
                          }
                          label={feature}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </FormGroup>
              </Paper>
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
              {loading ? "Calculating..." : "Calculate Price"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}
