import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  FormControl,
  TextField,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import Swal from "sweetalert2";


const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      // redirigir según tipo_Usuario
      if (user.tipo_Usuario === "Empleado") {
        navigate("/home");
      } else if (user.tipo_Usuario === "Aspirante") {
        navigate("/registro");
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error de autenticación',
        text: 'Correo o contraseña incorrectos',
      });
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#00509D",
        minHeight: "100vh",
        width: "100%",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        sx={{
          display: "flex",
          backgroundColor: "white",
          borderRadius: 5,
          boxShadow: 3,
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "center",
          alignItems: { xs: "center", md: "stretch" },
          width: { xs: "100%", sm: "90%", md: "80%", lg: "70%" },
          maxWidth: 1200,
          overflow: "hidden",
        }}
      >
        <Grid
          item
          size={6}
          xs={12}
          md={4}
          sx={{
            display: { xs: "none", sm: "flex", md: "flex" },
            alignItems: "center",
            justifyContent: "center",
            backgroundSize: "cover",
            borderTopLeftRadius: { xs: 0, md: 5 },
            borderBottomLeftRadius: { xs: 0, md: 5 },
            minHeight: { xs: 120, md: 300 },
          }}
        >
      
          <Box
            sx={{
              backgroundImage: "url('../img/foto.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              width: { xs: "60%", sm: "80%", md: "100%" },
              height: { xs: 120, sm: 250, md: "100%" },
              borderRadius: { xs: 0, md: 5 },
            }}
          >
          </Box>{" "}
        </Grid>
        {/* Formulario */}
        <Grid
          item
          size={6}
          xs={12}
          md={6}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: { xs: 0, md: 4 },
          }}
        >
          <Box
            component="form"
            onSubmit={handleLogin}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              padding: { xs: 2, sm: 3, md: 0 },
              alignItems: "center",
              width: "100%",
            }}
          >
            <img
              src="/img/logo_CH.png"
              alt="Logo Pequeño"
              style={{ width: "60%", maxWidth: 260, height: "auto" }}
            />

            <Typography
              variant="h3"
              align="center"
              sx={{ color: "#00296B", mb: 1, fontWeight: "bold" }}
            >
              Inicia Sesión
            </Typography>

            <FormControl fullWidth>
              <TextField
                label="Correo Electrónico"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{ mb: 2 }}
              />
              <TextField
                label="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{ mb: 2 }}
              />

              {error && (
                <Typography color="error" variant="body2" sx={{ mb: 2 }}>
                  {error}
                </Typography>
              )}

              <Button type="submit" variant="contained" sx={{ backgroundColor: "#003049" }}>
                Iniciar Sesión
              </Button>
            </FormControl>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Login;
