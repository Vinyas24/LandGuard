// Mock land registry data for demonstration
export const mockLandData = [
  {
    id: 1,
    plotNumber: "123/A",
    surveyNumber: "SV-2024-001",
    village: "Whitefield",
    district: "Bangalore Urban",
    owner: "Rajesh Kumar",
    area: "2400",
    unit: "sq ft",
    coordinates: [
      [12.9698, 77.7499],
      [12.9708, 77.7499],
      [12.9708, 77.7509],
      [12.9698, 77.7509],
      [12.9698, 77.7499]
    ],
    status: "verified",
    registrationDate: "2020-05-15",
    lastUpdated: "2024-01-10"
  },
  {
    id: 2,
    plotNumber: "456/B",
    surveyNumber: "SV-2024-002",
    village: "Koramangala",
    district: "Bangalore Urban",
    owner: "Priya Sharma",
    area: "1800",
    unit: "sq ft",
    coordinates: [
      [12.9352, 77.6245],
      [12.9362, 77.6245],
      [12.9362, 77.6255],
      [12.9352, 77.6255],
      [12.9352, 77.6245]
    ],
    status: "verified",
    registrationDate: "2019-08-22",
    lastUpdated: "2023-11-05"
  },
  {
    id: 3,
    plotNumber: "789/C",
    surveyNumber: "SV-2024-003",
    village: "Indiranagar",
    district: "Bangalore Urban",
    owner: "Amit Patel",
    area: "3200",
    unit: "sq ft",
    coordinates: [
      [12.9716, 77.6412],
      [12.9726, 77.6412],
      [12.9726, 77.6422],
      [12.9716, 77.6422],
      [12.9716, 77.6412]
    ],
    status: "suspicious",
    registrationDate: "2021-03-10",
    lastUpdated: "2021-03-15",
    issues: ["Multiple ownership claims detected", "Boundary dispute reported"]
  },
  {
    id: 4,
    plotNumber: "101/D",
    surveyNumber: "SV-2024-004",
    village: "Jayanagar",
    district: "Bangalore Urban",
    owner: "Sunita Reddy",
    area: "2800",
    unit: "sq ft",
    coordinates: [
      [12.9250, 77.5838],
      [12.9260, 77.5838],
      [12.9260, 77.5848],
      [12.9250, 77.5848],
      [12.9250, 77.5838]
    ],
    status: "verified",
    registrationDate: "2022-11-30",
    lastUpdated: "2024-02-20"
  },
  {
    id: 5,
    plotNumber: "202/E",
    surveyNumber: "SV-2024-005",
    village: "Malleshwaram",
    district: "Bangalore Urban",
    owner: "Unknown Owner",
    area: "1500",
    unit: "sq ft",
    coordinates: [
      [13.0000, 77.5700],
      [13.0010, 77.5700],
      [13.0010, 77.5710],
      [13.0000, 77.5710],
      [13.0000, 77.5700]
    ],
    status: "invalid",
    registrationDate: "N/A",
    lastUpdated: "N/A",
    issues: ["Owner mismatch", "Fraudulent document detected", "Overlapping boundary with plot 303/F"]
  }
];

export const searchLandData = (plotNumber, village, district) => {
  return mockLandData.filter(land => {
    const plotMatch = !plotNumber || land.plotNumber.toLowerCase().includes(plotNumber.toLowerCase());
    const villageMatch = !village || land.village.toLowerCase().includes(village.toLowerCase());
    const districtMatch = !district || land.district.toLowerCase().includes(district.toLowerCase());
    return plotMatch && villageMatch && districtMatch;
  });
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'verified':
      return '#16a34a'; // green
    case 'suspicious':
      return '#eab308'; // yellow
    case 'invalid':
      return '#dc2626'; // red
    default:
      return '#6b7280'; // gray
  }
};

export const getStatusLabel = (status) => {
  switch (status) {
    case 'verified':
      return 'Verified';
    case 'suspicious':
      return 'Suspicious';
    case 'invalid':
      return 'Invalid';
    default:
      return 'Unknown';
  }
};