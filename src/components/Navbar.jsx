import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const role = user?.tipo_Usuario?.toLowerCase();

  if (user === undefined) return null; // mientras carga el usuario
  console.log("Usuario autenticado:", user);

  return (
    <AppBar position="static" sx={{ bgcolor: "#1D4578" }}>
      <Container maxWidth="xl">
        <Toolbar>
         
          <Box sx={{ flexGrow: 1 }}>
            <img src="./img/logo2.png" alt="Logo" width="140" height="80" />
          </Box>

         
          {isAuthenticated ? (
            <>
              {/* MENÚ PARA EMPLEADOS  */}
              {role === "empleado" && (
                <>
                  <Link
                    component="button"
                    onClick={() => navigate("/home")}
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 3 }}
                  >
                    <Typography variant="body1">Inicio</Typography>
                  </Link>

                  <Link
                    component="button"
                    onClick={() => navigate("/aspirantes")}
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 3 }}
                  >
                    <Typography variant="body1">Aspirantes</Typography>
                  </Link>

                  <Link
                    component="button"
                    onClick={() => navigate("/empleados")}
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 3 }}
                  >
                    <Typography variant="body1">Empleados</Typography>
                  </Link>

                  <Link
                    component="button"
                    onClick={() => navigate("/perfil")}
                    color="inherit"
                    underline="hover"
                    sx={{ mx: 3 }}
                  >
                    <Typography variant="body1">Perfil</Typography>
                  </Link>
                </>
              )}

              {/* ==== MENÚ PARA ASPIRANTES ==== */}
              {role === "aspirante" && (
                <Link
                  component="button"
                  onClick={() => navigate("/registro")}
                  color="black"
                  underline="hover"
                  sx={{ mx: 3 }}
                >
                  
                </Link>
              )}

              {/* ==== BOTÓN CERRAR SESIÓN ==== */}
              <Button
  variant="contained"
  sx={{
    backgroundColor: "#054887",
    color: "white",
    padding: "8px 16px",
    '&:hover': {
      backgroundColor: "White",
      color: "#00509D",
    },
  }}
  onClick={() => navigate("/")}
>
  Cerrar sesión
</Button>
            </>
          ) : (
            // ==== USUARIO NO AUTENTICADO ====
            <Button
  variant="text"
  sx={{
    color: "white",
    fontWeight: 500,
    fontSize: "1rem",
    variant: "contained",
    textTransform: "none",
    padding: "8px 16px",
    '&:hover': {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
    },
  }}
  onClick={() => navigate("/")}
>
  Iniciar sesión
</Button>

          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
