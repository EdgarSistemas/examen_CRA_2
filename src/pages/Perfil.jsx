import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { 
  Box, 
  Grid, 
  Typography, 
  CircularProgress, 
  Card, 
  CardContent,
  Avatar,
  Chip,
  Divider,
  Paper
} from "@mui/material";
import { 
  Email, 
  Phone, 
  LocationOn, 
  Work, 
  AttachMoney,
  Person,
  Cake
} from "@mui/icons-material";
import { empleadoService } from "../services/APIServices";

function Perfil() {
  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("No hay sesión activa");
      return;
    }

    empleadoService.getEmpleadoById(user.id)
      .then((data) => {
        setEmpleado(data);
        setLoading(false);
      })
      .catch(() => {
        alert("Error al cargar el perfil");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <Box sx={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          minHeight: "80vh" 
        }}>
          <CircularProgress size={60} thickness={4} />
        </Box>
        <Footer />
      </>
    );
  }

  if (!empleado) {
    return (
      <>
        <Navbar />
        <Box sx={{ 
          textAlign: "center", 
          minHeight: "80vh", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center" 
        }}>
          <Typography variant="h6" color="textSecondary">
            No se encontró la información del empleado.
          </Typography>
        </Box>
        <Footer />
      </>
    );
  }

  // Función para generar iniciales del avatar
  const getInitials = (nombre, apellidoP, apellidoM) => {
    return `${nombre?.charAt(0) || ''}${apellidoP?.charAt(0) || ''}${apellidoM?.charAt(0) || ''}`;
  };

  return (
    <>
      <Navbar />
      <Box sx={{ 
        minHeight: "100vh", 
        py: 5,
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        backgroundAttachment: 'fixed'
      }}>
        <Grid container justifyContent="center" spacing={4}>
          {/* Tarjeta de perfil principal */}
          <Grid item xs={12} md={8} lg={6}>
            <Card sx={{ 
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              borderRadius: 3,
              overflow: 'hidden',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)'
            }}>
              {/* Header con gradiente */}
              <Box sx={{
                background: 'linear-gradient(135deg, #07264a 0%, #054887 100%)',
                py: 4,
                textAlign: 'center',
                color: 'white'
              }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    border: '4px solid rgba(255,255,255,0.3)',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                  }}
                >
                  {getInitials(empleado.nombre, empleado.apellido_Paterno, empleado.apellido_Materno)}
                </Avatar>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  {empleado.nombre} {empleado.apellido_Paterno} {empleado.apellido_Materno}
                </Typography>
                <Chip 
                  label={empleado.puesto} 
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 'bold',
                    backdropFilter: 'blur(10px)'
                  }} 
                />
              </Box>

              <CardContent sx={{ p: 4 }}>
                {/* Información personal */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h6" gutterBottom sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    color: '#054887',
                    mb: 3
                  }}>
                    <Person sx={{ mr: 1 }} />
                    Información Personal
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Email sx={{ mr: 2, color: '#054887' }} />
                        <Box>
                          <Typography variant="caption" color="textSecondary">
                            Email
                          </Typography>
                          <Typography variant="body1">
                            {empleado.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Phone sx={{ mr: 2, color: '#054887' }} />
                        <Box>
                          <Typography variant="caption" color="textSecondary">
                            Teléfono
                          </Typography>
                          <Typography variant="body1">
                            {empleado.telefono}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <LocationOn sx={{ mr: 2, color: '#054887' }} />
                        <Box>
                          <Typography variant="caption" color="textSecondary">
                            Dirección
                          </Typography>
                          <Typography variant="body1">
                            {empleado.direccion}, {empleado.ciudad}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>

                <Divider sx={{ my: 3 }} />

                {/* Información laboral */}
                <Box>
                  <Typography variant="h6" gutterBottom sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    color: '#054887',
                    mb: 3
                  }}>
                    <Work sx={{ mr: 1 }} />
                    Información Laboral
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Paper 
                        elevation={0} 
                        sx={{ 
                          p: 2, 
                          textAlign: 'center',
                          bgcolor: '#f8f9ff',
                          borderRadius: 2
                        }}
                      >
                        <Work sx={{ color: '#054887', mb: 1 }} />
                        <Typography variant="caption" display="block" color="textSecondary">
                          Puesto
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {empleado.puesto}
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Paper 
                        elevation={0} 
                        sx={{ 
                          p: 2, 
                          textAlign: 'center',
                          bgcolor: '#f8f9ff',
                          borderRadius: 2
                        }}
                      >
                        <AttachMoney sx={{ color: '#054887', mb: 1 }} />
                        <Typography variant="caption" display="block" color="textSecondary">
                          Salario
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          ${empleado.salario?.toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>

                {/* Mensaje de bienvenida */}
                <Paper 
                  elevation={0} 
                  sx={{ 
                    mt: 4, 
                    p: 3, 
                    bgcolor: 'linear-gradient(135deg, #054887 0%, #0069cb 100%)',
                    background: 'linear-gradient(135deg, #054887 0%, #f5576c 100%)',
                    color: 'white',
                    borderRadius: 2,
                    textAlign: 'center'
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    ¡Bienvenido de vuelta! 🎉
                  </Typography>
                  <Typography variant="body2">
                    Estamos contentos de tenerte en nuestro equipo.
                  </Typography>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
      <Footer />
    </>
  );
}

export default Perfil;