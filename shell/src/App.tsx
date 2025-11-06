import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import {
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Paper,
  CircularProgress,
  Tab,
  Tabs,
} from "@mui/material";
import { createTheme } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import DashboardIcon from "@mui/icons-material/Dashboard";
import "./styles.css";

const AuthApp = lazy(() =>
  import("auth/App").then((module) => ({
    default: () => <module.default standalone={false} />,
  }))
);
const DashboardApp = lazy(() =>
  import("dashboard/App").then((module) => ({
    default: () => <module.default standalone={false} />,
  }))
);

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    background: {
      default: "#f5f5f5",
    },
  },
});

const LoadingFallback = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="200px"
  >
    <CircularProgress />
  </Box>
);

const Navigation = () => {
  const location = useLocation();
  const paths = ["/", "/auth", "/dashboard"];
  const currentIndex = Math.max(paths.indexOf(location.pathname), 0);

  return (
    <Tabs value={currentIndex} centered>
      <Tab
        icon={<HomeIcon />}
        label="Home"
        component={Link}
        to="/"
        sx={{ minWidth: 120 }}
      />
      <Tab
        icon={<LoginIcon />}
        label="Auth"
        component={Link}
        to="/auth"
        sx={{ minWidth: 120 }}
      />
      <Tab
        icon={<DashboardIcon />}
        label="Dashboard"
        component={Link}
        to="/dashboard"
        sx={{ minWidth: 120 }}
      />
    </Tabs>
  );
};

const Home = () => (
  <Box mt={4}>
    <Typography variant="h3" component="h1" gutterBottom align="center">
      Welcome to Micro-Frontend Demo
    </Typography>
    <Typography variant="h6" align="center" color="textSecondary" paragraph>
      This is a demonstration of micro-frontend architecture using Module
      Federation
    </Typography>
  </Box>
);

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static" color="default" elevation={0}>
            <Toolbar>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>
                Micro-Frontend Demo
              </Typography>
              <Navigation />
            </Toolbar>
          </AppBar>

          <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Paper elevation={1} sx={{ p: 3 }}>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth/*" element={<AuthApp />} />
                  <Route path="/dashboard/*" element={<DashboardApp />} />
                </Routes>
              </Suspense>
            </Paper>
          </Container>
        </Box>
      </Router>
    </ThemeProvider>
  );
}
