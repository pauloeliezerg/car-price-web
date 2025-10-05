// Dados extraídos do dataset para validação

export const CAR_MAKES = [
  "Aston Martin",
  "Audi",
  "BMW",
  "Bentley",
  "Bugatti",
  "Chevrolet",
  "Chevy",
  "Chrysler",
  "Ferrari",
  "Fiat",
  "Ford",
  "Honda",
  "Hyundai",
  "Jaguar",
  "Kia",
  "Lamborghini",
  "Land Rover",
  "Maserati",
  "Mazda",
  "McLaren",
  "Mercedes",
  "Mercedes-Benz",
  "Nissan",
  "Porsche",
  "Rolls-Royce",
  "Subaru",
  "Tesla",
  "Toyota",
  "Volkswagen",
].sort();

export interface CarModelsByMake {
  [key: string]: string[];
}

export const CAR_MODELS_BY_MAKE: CarModelsByMake = {
  "Aston Martin": ["DB11", "DBX", "Vantage"],
  Audi: ["A3", "A4", "A6", "Q5", "Q7"],
  BMW: ["3 Series", "5 Series", "X3", "X5", "X7"],
  Bentley: ["Bentayga", "Continental GT", "Flying Spur"],
  Bugatti: ["Chiron", "Veyron"],
  Chevrolet: ["Cruze", "Equinox", "Malibu", "Silverado", "Traverse"],
  Chevy: ["Camaro", "Equinox", "Malibu", "Silverado", "Traverse"],
  Chrysler: ["300", "Charger", "Dodge Durango", "Pacifica", "Voyager"],
  Ferrari: ["488 GTB", "F8 Tributo", "Portofino"],
  Fiat: ["500", "500X", "Doblo", "Panda", "Tipo"],
  Ford: ["Escape", "Explorer", "F-150", "Focus", "Mustang"],
  Honda: ["Accord", "CR-V", "Civic", "Fit", "Pilot"],
  Hyundai: ["Elantra", "Kona", "Santa Fe", "Sonata", "Tucson"],
  Jaguar: ["F-Type", "I-Pace", "XE", "XF", "XJ"],
  Kia: ["Forte", "Optima", "Sorento", "Soul", "Sportage"],
  Lamborghini: ["Aventador", "Huracan", "Urus"],
  "Land Rover": ["Defender", "Discovery", "Evoque", "Range Rover", "Velar"],
  Maserati: ["Ghibli", "Levante", "Quattroporte"],
  Mazda: ["CX-5", "CX-9", "MX-5 Miata", "Mazda3", "Mazda6"],
  McLaren: ["570S", "720S", "P1"],
  Mercedes: ["A-Class", "C-Class", "E-Class", "GLC", "S-Class"],
  "Mercedes-Benz": ["G-Class", "Maybach", "S-Class"],
  Nissan: ["Altima", "Leaf", "Maxima", "Rogue", "Sentra"],
  Porsche: ["911", "Cayenne", "Macan", "Panamera", "Taycan"],
  "Rolls-Royce": ["Cullinan", "Ghost", "Phantom"],
  Subaru: ["Crosstrek", "Forester", "Impreza", "Legacy", "Outback"],
  Tesla: ["Model 3", "Model S", "Model X", "Model Y"],
  Toyota: ["Camry", "Corolla", "Highlander", "RAV4", "Tacoma"],
  Volkswagen: ["Beetle", "Golf", "Jetta", "Passat", "Tiguan"],
};

export const FUEL_TYPES = ["Gasoline", "Diesel", "Electric", "Hybrid"];

export const COLORS = [
  "Black",
  "Blue",
  "Brown",
  "Gray",
  "Green",
  "Orange",
  "Red",
  "Silver",
  "White",
  "Yellow",
].sort();

export const TRANSMISSIONS = ["Automatic", "Manual"];

export const CONDITIONS = ["New", "Like New", "Used"];

export const ACCIDENT_OPTIONS = ["No", "Yes"];

export const FEATURES = [
  "Backup Camera",
  "Bluetooth",
  "GPS",
  "Heated Seats",
  "Leather Seats",
  "Navigation",
  "Remote Start",
  "Sunroof",
];

export const YEAR_RANGE = {
  min: 2010,
  max: 2023,
};

export const MILEAGE_RANGE = {
  min: 5015,
  max: 149987,
};

// Helper para obter todos os modelos (para busca)
export const ALL_CAR_MODELS = Object.values(CAR_MODELS_BY_MAKE).flat().sort();
