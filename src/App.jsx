import React, { useState, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  ComposedChart,
} from "recharts";
import {
  addEmigrant,
  getEmigrants,
  updateEmigrant,
  deleteEmigrant,
} from "./services/emigrantsService";
import {
  bulkUploadEmigrants,
  sampleEmigrantsData,
} from "./services/bulkUploadService";
import { auth } from "./firebase";
import Auth from "./components/Auth";
import CSVUpload from "./components/CSVUpload";
import RealDataUploader from "./components/RealDataUploader";
import CandlestickChart from "./components/CandlestickChart";
import SpanChart from "./components/SpanChart";
import ChoroplethMap from "./components/ChoroplethMap";
import {
  getCivilStatusData,
  getSexData,
  getCountryData,
  getCountryTotals,
} from "./services/dataService";
import {
  deleteZeroRecords,
  migrateCivilStatusToEmigrants,
  deleteAllFromCollection,
} from "./services/cleanupService";
import { getRegionalData } from "./services/regionalDataService";
import "./style.css";

const COLORS = [
  "#8b5cf6",
  "#6366f1",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
];

function App() {
  const [user, loading, error] = useAuthState(auth);
  const [emigrants, setEmigrants] = useState([]);
  const [civilStatusData, setCivilStatusData] = useState([]);
  const [sexData, setSexData] = useState([]);
  const [countryData, setCountryData] = useState([]);
  const [regionalData, setRegionalData] = useState([]);
  const [formData, setFormData] = useState({
    year: "",
    single: "",
    married: "",
    widower: "",
    separated: "",
    divorced: "",
    notReported: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [yearRange, setYearRange] = useState({ start: "", end: "" });
  const [selectedChart, setSelectedChart] = useState("all");

  // Load emigrants data when user is authenticated
  useEffect(() => {
    if (user) {
      loadEmigrants();
      loadRealData();
    } else {
      setEmigrants([]);
      setCivilStatusData([]);
      setSexData([]);
      setCountryData([]);
      setRegionalData([]);
    }
  }, [user]);

  // Handle navigation to upload page from anonymous users
  useEffect(() => {
    const handleNavigateToUpload = () => {
      setActiveView("upload");
    };

    window.addEventListener("navigateToUpload", handleNavigateToUpload);

    // Also handle hash changes
    const handleHashChange = () => {
      if (window.location.hash === "#upload") {
        setActiveView("upload");
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    // Check initial hash
    if (window.location.hash === "#upload") {
      setActiveView("upload");
    }

    return () => {
      window.removeEventListener("navigateToUpload", handleNavigateToUpload);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const loadEmigrants = async () => {
    try {
      setDataLoading(true);
      const data = await getEmigrants();
      setEmigrants(data);
    } catch (error) {
      console.error("Error loading emigrants:", error);
      alert("Error loading data. Please try again.");
    } finally {
      setDataLoading(false);
    }
  };

  const loadRealData = async () => {
    try {
      const [civilStatus, sex, country, regional] = await Promise.all([
        getCivilStatusData(),
        getSexData(),
        getCountryData(),
        getRegionalData(),
      ]);

      console.log("Loaded data:", {
        civilStatus: civilStatus.length,
        sex: sex.length,
        country: country.length,
        regional: regional.length,
      });

      setCivilStatusData(civilStatus);
      setSexData(sex);
      setCountryData(country);
      setRegionalData(regional);

      // Add fallback sample data if no real data is available
      if (civilStatus.length === 0) {
        const sampleCivilStatus = [
          {
            year: 2018,
            single: 45000,
            married: 38000,
            widower: 2000,
            separated: 1800,
            divorced: 900,
          },
          {
            year: 2019,
            single: 47000,
            married: 39000,
            widower: 2100,
            separated: 1900,
            divorced: 950,
          },
          {
            year: 2020,
            single: 44000,
            married: 36000,
            widower: 1900,
            separated: 1700,
            divorced: 850,
          },
        ];
        setCivilStatusData(sampleCivilStatus);
      }

      if (sex.length === 0) {
        const sampleSexData = [
          { year: 2018, male: 42000, female: 48000, total: 90000 },
          { year: 2019, male: 44000, female: 50000, total: 94000 },
          { year: 2020, male: 41000, female: 47000, total: 88000 },
        ];
        setSexData(sampleSexData);
      }

      if (country.length === 0) {
        const sampleCountryData = [
          {
            year: 2018,
            usa: 25000,
            canada: 15000,
            japan: 12000,
            australia: 8000,
            italy: 5000,
          },
          {
            year: 2019,
            usa: 26000,
            canada: 16000,
            japan: 13000,
            australia: 9000,
            italy: 5500,
          },
          {
            year: 2020,
            usa: 24000,
            canada: 14000,
            japan: 11000,
            australia: 7000,
            italy: 4500,
          },
        ];
        setCountryData(sampleCountryData);
      }
    } catch (error) {
      console.error("Error loading real data:", error);

      // Set fallback data on error
      setCivilStatusData([
        {
          year: 2018,
          single: 45000,
          married: 38000,
          widower: 2000,
          separated: 1800,
          divorced: 900,
        },
        {
          year: 2019,
          single: 47000,
          married: 39000,
          widower: 2100,
          separated: 1900,
          divorced: 950,
        },
        {
          year: 2020,
          single: 44000,
          married: 36000,
          widower: 1900,
          separated: 1700,
          divorced: 850,
        },
      ]);

      setSexData([
        { year: 2018, male: 42000, female: 48000, total: 90000 },
        { year: 2019, male: 44000, female: 50000, total: 94000 },
        { year: 2020, male: 41000, female: 47000, total: 88000 },
      ]);

      setCountryData([
        {
          year: 2018,
          usa: 25000,
          canada: 15000,
          japan: 12000,
          australia: 8000,
          italy: 5000,
        },
        {
          year: 2019,
          usa: 26000,
          canada: 16000,
          japan: 13000,
          australia: 9000,
          italy: 5500,
        },
        {
          year: 2020,
          usa: 24000,
          canada: 14000,
          japan: 11000,
          australia: 7000,
          italy: 4500,
        },
      ]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setDataLoading(true);

      const data = {
        year: parseInt(formData.year),
        single: parseInt(formData.single) || 0,
        married: parseInt(formData.married) || 0,
        widower: parseInt(formData.widower) || 0,
        separated: parseInt(formData.separated) || 0,
        divorced: parseInt(formData.divorced) || 0,
        notReported: parseInt(formData.notReported) || 0,
      };

      if (editingId) {
        await updateEmigrant(editingId, data);
        setEditingId(null);
      } else {
        await addEmigrant(data);
      }

      setFormData({
        year: "",
        single: "",
        married: "",
        widower: "",
        separated: "",
        divorced: "",
        notReported: "",
      });

      await loadEmigrants();
    } catch (error) {
      console.error("Error saving emigrant:", error);
      alert("Error saving data. Please try again.");
    } finally {
      setDataLoading(false);
    }
  };

  const handleEdit = (emigrant) => {
    setFormData({
      year: emigrant.year.toString(),
      single: emigrant.single.toString(),
      married: emigrant.married.toString(),
      widower: emigrant.widower.toString(),
      separated: emigrant.separated.toString(),
      divorced: emigrant.divorced.toString(),
      notReported: emigrant.notReported.toString(),
    });
    setEditingId(emigrant.id);
    setActiveView("manage");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        setDataLoading(true);
        await deleteEmigrant(id);
        await loadEmigrants();
      } catch (error) {
        console.error("Error deleting emigrant:", error);
        alert("Error deleting data. Please try again.");
      } finally {
        setDataLoading(false);
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      year: "",
      single: "",
      married: "",
      widower: "",
      separated: "",
      divorced: "",
      notReported: "",
    });
  };

  const handleLoadSampleData = async () => {
    if (
      window.confirm("This will add sample data to the database. Continue?")
    ) {
      try {
        setDataLoading(true);
        await bulkUploadEmigrants(sampleEmigrantsData);
        await loadEmigrants();
        alert("Sample data loaded successfully!");
      } catch (error) {
        console.error("Error loading sample data:", error);
        alert("Error loading sample data.");
      } finally {
        setDataLoading(false);
      }
    }
  };

  // Filter data based on year range
  const getFilteredData = () => {
    let filtered = [...emigrants].sort((a, b) => a.year - b.year);

    if (yearRange.start) {
      filtered = filtered.filter((e) => e.year >= parseInt(yearRange.start));
    }
    if (yearRange.end) {
      filtered = filtered.filter((e) => e.year <= parseInt(yearRange.end));
    }

    return filtered;
  };

  const filteredEmigrants = getFilteredData();

  // Prepare data for different chart types
  const chartData = filteredEmigrants.map((emigrant) => ({
    year: emigrant.year,
    Single: emigrant.single,
    Married: emigrant.married,
    Widower: emigrant.widower,
    Separated: emigrant.separated,
    Divorced: emigrant.divorced,
    "Not Reported": emigrant.notReported,
    Total:
      emigrant.single +
      emigrant.married +
      emigrant.widower +
      emigrant.separated +
      emigrant.divorced +
      emigrant.notReported,
  }));

  // Composition data (Pie chart) - aggregate all years
  const compositionData = [
    {
      name: "Single",
      value: filteredEmigrants.reduce((sum, e) => sum + e.single, 0),
    },
    {
      name: "Married",
      value: filteredEmigrants.reduce((sum, e) => sum + e.married, 0),
    },
    {
      name: "Widower",
      value: filteredEmigrants.reduce((sum, e) => sum + e.widower, 0),
    },
    {
      name: "Separated",
      value: filteredEmigrants.reduce((sum, e) => sum + e.separated, 0),
    },
    {
      name: "Divorced",
      value: filteredEmigrants.reduce((sum, e) => sum + e.divorced, 0),
    },
    {
      name: "Not Reported",
      value: filteredEmigrants.reduce((sum, e) => sum + e.notReported, 0),
    },
  ];

  // Scatter data (Relationship between married and single)
  const scatterData = chartData.map((d) => ({
    year: d.year,
    married: d.Married,
    single: d.Single,
  }));

  // Geographic representation data (Top regions - sample data)
  const geographicData = [
    { region: "Middle East", emigrants: 45000, percentage: 35 },
    { region: "North America", emigrants: 32000, percentage: 25 },
    { region: "Asia Pacific", emigrants: 25000, percentage: 20 },
    { region: "Europe", emigrants: 18000, percentage: 14 },
    { region: "Others", emigrants: 8000, percentage: 6 },
  ];

  // Calculate statistics
  const totalEmigrants = filteredEmigrants.reduce(
    (sum, e) =>
      sum +
      e.single +
      e.married +
      e.widower +
      e.separated +
      e.divorced +
      e.notReported,
    0
  );

  const avgPerYear =
    filteredEmigrants.length > 0
      ? Math.round(totalEmigrants / filteredEmigrants.length)
      : 0;

  const maxYear = filteredEmigrants.reduce(
    (max, e) => {
      const total =
        e.single +
        e.married +
        e.widower +
        e.separated +
        e.divorced +
        e.notReported;
      return total > max.total ? { year: e.year, total } : max;
    },
    { year: 0, total: 0 }
  );

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h1>Authentication Error</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="app">
      {!user && activeView !== "upload" ? (
        <div className="auth-container">
          <div className="auth-card">
            <h1>Filipino Emigrants Dashboard</h1>
            <p>
              Track and analyze Filipino emigration data with comprehensive
              visualizations
            </p>
            <Auth user={user} />
          </div>
        </div>
      ) : (
        <div className="dashboard-layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="sidebar-header">
              <h2>📊 Filipino Emigrants</h2>
            </div>
            <nav className="sidebar-nav">
              {user && (
                <button
                  className={`nav-item ${
                    activeView === "dashboard" ? "active" : ""
                  }`}
                  onClick={() => setActiveView("dashboard")}
                >
                  <span className="nav-icon">📈</span>
                  Dashboard
                </button>
              )}
              {user && (
                <button
                  className={`nav-item ${
                    activeView === "manage" ? "active" : ""
                  }`}
                  onClick={() => setActiveView("manage")}
                >
                  <span className="nav-icon">📝</span>
                  Manage Data
                </button>
              )}
              <button
                className={`nav-item ${
                  activeView === "upload" ? "active" : ""
                }`}
                onClick={() => setActiveView("upload")}
              >
                <span className="nav-icon">📤</span>
                Upload CSV
              </button>
            </nav>
            <div className="sidebar-footer">
              <Auth user={user} />
            </div>
          </aside>

          {/* Main Content */}
          <main className="main-content">
            <header className="content-header">
              <h1>
                {activeView === "dashboard" && user && "Analytics Dashboard"}
                {activeView === "manage" && user && "Data Management"}
                {activeView === "upload" && "Bulk Upload"}
              </h1>
              {!user && activeView === "upload" && (
                <p className="anonymous-notice">
                  🔓 You can upload data without signing in. For full access to
                  analytics and data management, please sign in with Google.
                </p>
              )}
              {activeView === "dashboard" && user && (
                <div className="filters">
                  <div className="filter-group">
                    <label>From Year:</label>
                    <input
                      type="number"
                      placeholder="Start"
                      value={yearRange.start}
                      onChange={(e) =>
                        setYearRange({ ...yearRange, start: e.target.value })
                      }
                    />
                  </div>
                  <div className="filter-group">
                    <label>To Year:</label>
                    <input
                      type="number"
                      placeholder="End"
                      value={yearRange.end}
                      onChange={(e) =>
                        setYearRange({ ...yearRange, end: e.target.value })
                      }
                    />
                  </div>
                  <button
                    className="filter-reset"
                    onClick={() => setYearRange({ start: "", end: "" })}
                  >
                    Reset
                  </button>
                </div>
              )}
            </header>

            {activeView === "dashboard" && (
              <>
                {/* Statistics Cards */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                      <h3>Total Emigrants</h3>
                      <p className="stat-value">
                        {totalEmigrants.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-info">
                      <h3>Years Tracked</h3>
                      <p className="stat-value">{filteredEmigrants.length}</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                      <h3>Avg Per Year</h3>
                      <p className="stat-value">
                        {avgPerYear.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">🏆</div>
                    <div className="stat-info">
                      <h3>Peak Year</h3>
                      <p className="stat-value">{maxYear.year}</p>
                    </div>
                  </div>
                </div>

                {/* Chart Filter */}
                <div className="chart-filter">
                  <label>Show Charts:</label>
                  <select
                    value={selectedChart}
                    onChange={(e) => setSelectedChart(e.target.value)}
                  >
                    <option value="all">All Charts</option>
                    <option value="comparison">Comparison Only</option>
                    <option value="composition">Composition Only</option>
                    <option value="trends">Trends Only</option>
                    <option value="distribution">Distribution Only</option>
                    <option value="relationships">Relationships Only</option>
                    <option value="geographic">Geographic Only</option>
                    <option value="candlestick">Candlestick Only</option>
                    <option value="span">Span Chart Only</option>
                    <option value="choropleth">Choropleth Only</option>
                  </select>
                </div>

                {/* Debug Info */}
                {console.log("Debug - Chart data lengths:", {
                  chartData: chartData.length,
                  sexData: sexData.length,
                  civilStatusData: civilStatusData.length,
                  countryData: countryData.length,
                  selectedChart: selectedChart,
                })}

                {/* Charts Grid */}
                {chartData.length > 0 ? (
                  <div className="charts-grid">
                    {/* 1. COMPARISON - Bar Chart */}
                    {(selectedChart === "all" ||
                      selectedChart === "comparison") && (
                      <div className="chart-card">
                        <h3>📊 Comparison: Emigrants by Marital Status</h3>
                        <p className="chart-description">
                          Compare emigrant numbers across different marital
                          statuses per year
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <BarChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Single" fill="#0088FE" />
                            <Bar dataKey="Married" fill="#00C49F" />
                            <Bar dataKey="Widower" fill="#FFBB28" />
                            <Bar dataKey="Separated" fill="#FF8042" />
                            <Bar dataKey="Divorced" fill="#8884D8" />
                            <Bar dataKey="Not Reported" fill="#82CA9D" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 2. COMPOSITION - Pie Chart */}
                    {(selectedChart === "all" ||
                      selectedChart === "composition") && (
                      <div className="chart-card">
                        <h3>
                          🍰 Composition: Overall Marital Status Distribution
                        </h3>
                        <p className="chart-description">
                          Proportional breakdown of emigrants by marital status
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <PieChart>
                            <Pie
                              data={compositionData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, percent }) =>
                                `${name}: ${(percent * 100).toFixed(1)}%`
                              }
                              outerRadius={100}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              {compositionData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={COLORS[index % COLORS.length]}
                                />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 3. TRENDS - Line Chart */}
                    {(selectedChart === "all" ||
                      selectedChart === "trends") && (
                      <div className="chart-card">
                        <h3>📈 Trends: Emigration Over Time</h3>
                        <p className="chart-description">
                          Track emigration trends across different marital
                          statuses
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <LineChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="Single"
                              stroke="#0088FE"
                              strokeWidth={2}
                            />
                            <Line
                              type="monotone"
                              dataKey="Married"
                              stroke="#00C49F"
                              strokeWidth={2}
                            />
                            <Line
                              type="monotone"
                              dataKey="Total"
                              stroke="#FF0000"
                              strokeWidth={3}
                              strokeDasharray="5 5"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 4. DISTRIBUTION - Area Chart */}
                    {(selectedChart === "all" ||
                      selectedChart === "distribution") && (
                      <div className="chart-card">
                        <h3>
                          📉 Distribution: Stacked Emigration Distribution
                        </h3>
                        <p className="chart-description">
                          Visualize the cumulative distribution of emigrants
                          over time
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <AreaChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Area
                              type="monotone"
                              dataKey="Single"
                              stackId="1"
                              stroke="#0088FE"
                              fill="#0088FE"
                            />
                            <Area
                              type="monotone"
                              dataKey="Married"
                              stackId="1"
                              stroke="#00C49F"
                              fill="#00C49F"
                            />
                            <Area
                              type="monotone"
                              dataKey="Widower"
                              stackId="1"
                              stroke="#FFBB28"
                              fill="#FFBB28"
                            />
                            <Area
                              type="monotone"
                              dataKey="Separated"
                              stackId="1"
                              stroke="#FF8042"
                              fill="#FF8042"
                            />
                            <Area
                              type="monotone"
                              dataKey="Divorced"
                              stackId="1"
                              stroke="#8884D8"
                              fill="#8884D8"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 5. RELATIONSHIPS - Scatter Chart */}
                    {(selectedChart === "all" ||
                      selectedChart === "relationships") && (
                      <div className="chart-card">
                        <h3>🔗 Relationships: Single vs Married Emigrants</h3>
                        <p className="chart-description">
                          Explore correlation between single and married
                          emigrants
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <ScatterChart
                            margin={{
                              top: 20,
                              right: 30,
                              left: 20,
                              bottom: 20,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              type="number"
                              dataKey="single"
                              name="Single"
                              label={{
                                value: "Single Emigrants",
                                position: "insideBottom",
                                offset: -10,
                              }}
                            />
                            <YAxis
                              type="number"
                              dataKey="married"
                              name="Married"
                              label={{
                                value: "Married Emigrants",
                                angle: -90,
                                position: "insideLeft",
                              }}
                            />
                            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                            <Legend />
                            <Scatter
                              name="Year Data"
                              data={scatterData}
                              fill="#8884d8"
                            >
                              {scatterData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={COLORS[index % COLORS.length]}
                                />
                              ))}
                            </Scatter>
                          </ScatterChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 6. GEOGRAPHIC - Bar Chart (Regional Distribution) */}
                    {(selectedChart === "all" ||
                      selectedChart === "geographic") && (
                      <div className="chart-card">
                        <h3>
                          🌍 Geographic: Distribution by Destination Region
                        </h3>
                        <p className="chart-description">
                          Filipino emigrants by destination region (sample data)
                        </p>
                        <ResponsiveContainer width="100%" height={350}>
                          <ComposedChart
                            data={geographicData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="region" />
                            <YAxis
                              yAxisId="left"
                              label={{
                                value: "Emigrants",
                                angle: -90,
                                position: "insideLeft",
                              }}
                            />
                            <YAxis
                              yAxisId="right"
                              orientation="right"
                              label={{
                                value: "Percentage %",
                                angle: 90,
                                position: "insideRight",
                              }}
                            />
                            <Tooltip />
                            <Legend />
                            <Bar
                              yAxisId="left"
                              dataKey="emigrants"
                              fill="#0088FE"
                              name="Total Emigrants"
                            >
                              {geographicData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={COLORS[index % COLORS.length]}
                                />
                              ))}
                            </Bar>
                            <Line
                              yAxisId="right"
                              type="monotone"
                              dataKey="percentage"
                              stroke="#FF8042"
                              strokeWidth={2}
                              name="Percentage %"
                            />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* 7. CANDLESTICK - Gender Comparison */}
                    {(selectedChart === "all" ||
                      selectedChart === "candlestick") &&
                      sexData.length > 0 && (
                        <div className="chart-card">
                          <h3>
                            📊 Candlestick: Male vs Female Emigrants (1981-2020)
                          </h3>
                          <p className="chart-description">
                            Classic candlestick pattern visualization showing
                            male vs female emigrant trends from 1981-2020
                          </p>
                          <CandlestickChart
                            data={sexData.sort((a, b) => a.year - b.year)}
                            height={450}
                          />
                        </div>
                      )}

                    {/* 8. SPAN CHART - Data Ranges */}
                    {(selectedChart === "all" || selectedChart === "span") &&
                      civilStatusData.length > 0 && (
                        <div className="chart-card">
                          <h3>📏 Span Chart: Category Range Analysis</h3>
                          <p className="chart-description">
                            Shows the range (min, max, average) of emigrant
                            categories over time
                          </p>
                          <SpanChart
                            data={civilStatusData.sort(
                              (a, b) => a.year - b.year
                            )}
                          />
                        </div>
                      )}

                    {/* 9. CHOROPLETH - Philippine Regions Map */}
                    {(selectedChart === "all" ||
                      selectedChart === "choropleth") && (
                      <div className="chart-card">
                        <h3>
                          🗺️ Choropleth: Filipino Emigrants by Region of Origin
                        </h3>
                        <p className="chart-description">
                          Interactive map showing Filipino emigrant distribution
                          across Philippine regions (1988-2020). Filter by year
                          range to explore temporal patterns.
                        </p>
                        <ChoroplethMap data={regionalData} height={700} />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h2>No Data Available</h2>
                    <p>
                      Load sample data or upload real datasets to view
                      visualizations
                    </p>
                    <button
                      onClick={handleLoadSampleData}
                      disabled={dataLoading}
                    >
                      Load Sample Data
                    </button>
                  </div>
                )}
              </>
            )}

            {activeView === "manage" && (
              <>
                {/* CRUD Form */}
                <div className="form-card">
                  <h2>{editingId ? "Edit Record" : "Add New Record"}</h2>
                  <form onSubmit={handleSubmit} className="emigrant-form">
                    <div className="form-group">
                      <label htmlFor="year">Year:</label>
                      <input
                        type="number"
                        id="year"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        required
                        min="1900"
                        max="2030"
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor="single">Single:</label>
                        <input
                          type="number"
                          id="single"
                          name="single"
                          value={formData.single}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="married">Married:</label>
                        <input
                          type="number"
                          id="married"
                          name="married"
                          value={formData.married}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="widower">Widower:</label>
                        <input
                          type="number"
                          id="widower"
                          name="widower"
                          value={formData.widower}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="separated">Separated:</label>
                        <input
                          type="number"
                          id="separated"
                          name="separated"
                          value={formData.separated}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="divorced">Divorced:</label>
                        <input
                          type="number"
                          id="divorced"
                          name="divorced"
                          value={formData.divorced}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="notReported">Not Reported:</label>
                        <input
                          type="number"
                          id="notReported"
                          name="notReported"
                          value={formData.notReported}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>
                    </div>

                    <div className="form-buttons">
                      <button
                        type="submit"
                        disabled={dataLoading}
                        className="btn-primary"
                      >
                        {dataLoading
                          ? "Saving..."
                          : editingId
                          ? "Update Record"
                          : "Add Record"}
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          onClick={cancelEdit}
                          disabled={dataLoading}
                          className="btn-secondary"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Data Table */}
                <div className="table-card">
                  <div className="table-header">
                    <h2>All Records ({emigrants.length})</h2>
                    <button
                      onClick={handleLoadSampleData}
                      disabled={dataLoading}
                      className="btn-secondary"
                    >
                      Load Sample Data
                    </button>
                  </div>
                  {dataLoading && <div className="loader-small"></div>}
                  {emigrants.length === 0 && !dataLoading ? (
                    <p className="empty-message">
                      No records found. Add some data to get started!
                    </p>
                  ) : (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Year</th>
                            <th>Single</th>
                            <th>Married</th>
                            <th>Widower</th>
                            <th>Separated</th>
                            <th>Divorced</th>
                            <th>Not Reported</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {emigrants
                            .sort((a, b) => b.year - a.year)
                            .map((emigrant) => (
                              <tr key={emigrant.id}>
                                <td>
                                  <strong>{emigrant.year}</strong>
                                </td>
                                <td>{emigrant.single.toLocaleString()}</td>
                                <td>{emigrant.married.toLocaleString()}</td>
                                <td>{emigrant.widower.toLocaleString()}</td>
                                <td>{emigrant.separated.toLocaleString()}</td>
                                <td>{emigrant.divorced.toLocaleString()}</td>
                                <td>{emigrant.notReported.toLocaleString()}</td>
                                <td>
                                  <button
                                    onClick={() => handleEdit(emigrant)}
                                    disabled={dataLoading}
                                    className="btn-edit"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleDelete(emigrant.id)}
                                    disabled={dataLoading}
                                    className="btn-delete"
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeView === "upload" && (
              <div className="upload-container">
                {/* Database Cleanup Tools */}
                <div className="cleanup-section">
                  <h3>🧹 Database Cleanup Tools</h3>
                  <p className="cleanup-description">
                    Use these tools to clean up your database before uploading
                    new data
                  </p>
                  <div className="cleanup-buttons">
                    <button
                      onClick={async () => {
                        if (
                          window.confirm(
                            "Delete all zero-value records from the emigrants collection? This cannot be undone."
                          )
                        ) {
                          try {
                            setDataLoading(true);
                            const count = await deleteZeroRecords();
                            alert(`Deleted ${count} zero-value records`);
                            await loadEmigrants();
                          } catch (error) {
                            console.error(
                              "Error deleting zero records:",
                              error
                            );
                            alert("Error deleting records: " + error.message);
                          } finally {
                            setDataLoading(false);
                          }
                        }
                      }}
                      disabled={dataLoading}
                      className="btn-warning"
                    >
                      Delete Zero Records
                    </button>

                    <button
                      onClick={async () => {
                        if (
                          window.confirm(
                            "Copy data from civilStatus collection to emigrants collection? This will add the data without deleting anything."
                          )
                        ) {
                          try {
                            setDataLoading(true);
                            const count = await migrateCivilStatusToEmigrants();
                            alert(
                              `Migrated ${count} records from civilStatus to emigrants`
                            );
                            await loadEmigrants();
                          } catch (error) {
                            console.error("Error migrating data:", error);
                            alert("Error migrating data: " + error.message);
                          } finally {
                            setDataLoading(false);
                          }
                        }
                      }}
                      disabled={dataLoading}
                      className="btn-secondary"
                    >
                      Migrate civilStatus → emigrants
                    </button>

                    <button
                      onClick={async () => {
                        if (
                          window.confirm(
                            "Delete ALL records from emigrants collection? This cannot be undone!"
                          )
                        ) {
                          try {
                            setDataLoading(true);
                            const count = await deleteAllFromCollection(
                              "emigrants"
                            );
                            alert(
                              `Deleted ${count} records from emigrants collection`
                            );
                            await loadEmigrants();
                          } catch (error) {
                            console.error("Error deleting all records:", error);
                            alert("Error deleting records: " + error.message);
                          } finally {
                            setDataLoading(false);
                          }
                        }
                      }}
                      disabled={dataLoading}
                      className="btn-danger"
                    >
                      Delete All Emigrants Data
                    </button>
                  </div>
                </div>

                {/* Real Dataset Uploader */}
                <RealDataUploader onUploadComplete={loadEmigrants} />

                {/* Legacy CSV Upload */}
                <CSVUpload onUploadComplete={loadEmigrants} />
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
