import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Box, Typography, TextField, Grid, Button, FormControl, Alert } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import React, { useState } from "react";
import Swal from "sweetalert2";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
function Aspirantes() {
  const [showForm, setShowForm] = useState(false);
  const [aspirante, setAspirante] = useState({
    nombre: "",
    apellido_Paterno: "",
    apellido_Materno: "",
    direccion: "",
    ciudad: "",
    estudios: "",
    salario: "",
    sexo: "",
    puesto: "",
    email: "",
    telefono: "",
    password: "",
    tipo_Usuario: "",
  });

  const handleAddAspirante = () => setShowForm(true);

  const handleChange = (e) => {
    setAspirante({
      ...aspirante,
      [e.target.name]: e.target.value,
    });
  };

  const [errors, setErrors] = useState({});

  const validateText = (field, value) => {
    if (!value) return `${field} es requerido`;
    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(value)) return `${field} solo debe contener letras y espacios`;
    return "";
}
const validatePhone = (phone) => {
    if (!phone) return "El teléfono es requerido";
    if (!/^[0-9]{10}$/.test(phone)) return "Debe tener exactamente 10 dígitos";
    return "";
};

  const handleSubmit = async () => {
    if (!aspirante.nombre || !aspirante.puesto || !aspirante.telefono) {
      Swal.fire("Campos requeridos", "Por favor, llena los campos obligatorios", "warning");
      return;
    }

    //  Generar email y password automáticamente
    const nombreLimpio = aspirante.nombre.trim().split(" ")[0].toLowerCase();
    const correoGenerado = `${nombreLimpio}@talento.com`;
    const contrasenaGenerada = `${nombreLimpio}CH2025`;

    const nuevoAspirante = {
      ...aspirante,
      email: correoGenerado,
      password: contrasenaGenerada,
      tipo_Usuario: "Aspirante",
    };

    try {
      const response = await fetch("https://localhost:7294/api/Aspirantes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoAspirante),
      });

      if (response.ok) {
        Swal.fire({
          title: "Aspirante registrado 🎉",
          html: `
            <p><b>Correo:</b> ${correoGenerado}</p>
            <p><b>Contraseña:</b> ${contrasenaGenerada}</p>
            <p><b>Tipo de usuario:</b> Aspirante</p>
          `,
          icon: "success",
        });

        setShowForm(false);
        setAspirante({
          nombre: "",
          apellido_Paterno: "",
          apellido_Materno: "",
          direccion: "",
          ciudad: "",
          estudios: "",
          salario: "",
          sexo: "",
          puesto: "",
          email: "",
          telefono: "",
          password: "",
          tipo_Usuario: "",
        });
      } else {
        Swal.fire("Error", "No se pudo registrar el aspirante", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Ocurrió un error al conectar con el servidor", "error");
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: "100vh" }}>
        <Box sx={{ flex: 1, p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Información para Aspirantes
          </Typography>
          <Typography variant="body1">
            Aquí podrás registrarte para iniciar tu proceso de postulación.
          </Typography>
        </Box>

        <Box sx={{ ml: 2, p: 1, display: "flex", gap: 2 }}>
          <Button variant="contained" onClick={handleAddAspirante}>
            <AddIcon /> Nuevo aspirante
          </Button>
        </Box>

        {showForm && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", p: 3 }}>
            <Grid
  container
  spacing={4}
  sx={{
    justifyContent: "center",
    mb: 4,
    px: 2,
    border: "2px solid #e0e0e0",
    borderRadius: 3,
    p: 4,
    
    boxShadow: "0 4px 20px rgba(10, 60, 112, 0.1)"
  }}
>
  <Box sx={{ width: "100%" }}>
    <Typography 
      variant="h5" 
      gutterBottom 
      sx={{ 
        mb: 3, 
        fontWeight: "bold", 
        color: "#0a3c70",
        display: "flex",
        alignItems: "center",
        gap: 1
      }}
    >
      <PersonAddIcon sx={{ color: "#0069cb" }} />
      Registro de Aspirante
    </Typography>

    <FormControl fullWidth>
      {/* Fila 1: Nombres */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <TextField
            label="Nombre"
            name="nombre"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            autoComplete="off"
            value={aspirante.nombre}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                nombre: validateText("Nombre", e.target.value),
              }));
            }}
            fullWidth
            required
            error={!!errors.nombre}
            helperText={errors.nombre}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            label="Apellido Paterno"
            name="apellido_Paterno"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            autoComplete="off"
            value={aspirante.apellido_Paterno}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                apellido_Paterno: validateText("Apellido Paterno", e.target.value),
              }));
            }}
            fullWidth
            error={!!errors.apellido_Paterno}
            helperText={errors.apellido_Paterno}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            label="Apellido Materno"
            name="apellido_Materno"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            autoComplete="off"
            value={aspirante.apellido_Materno}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                apellido_Materno: validateText("Apellido Materno", e.target.value),
              }));
            }}
            fullWidth
            error={!!errors.apellido_Materno}
            helperText={errors.apellido_Materno}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
      </Grid>

      {/* Fila 2: Dirección, Ciudad, Estudios */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <TextField
            label="Dirección"
            name="direccion"
            autoComplete="off"
            value={aspirante.direccion}
            onChange={handleChange}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            label="Ciudad"
            name="ciudad"
            autoComplete="off"
            value={aspirante.ciudad}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                ciudad: validateText("Ciudad", e.target.value),
              }));
            }}
            fullWidth
            error={!!errors.ciudad}
            helperText={errors.ciudad}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            label="Estudios"
            name="estudios"
            autoComplete="off"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            value={aspirante.estudios}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                estudios: validateText("Estudios", e.target.value),
              }));
            }}
            fullWidth
            error={!!errors.estudios}
            helperText={errors.estudios}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
      </Grid>

      {/* Fila 3: Puesto y Teléfono */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <TextField
            label="Puesto"
            name="puesto"
            autoComplete="off"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            value={aspirante.puesto}
            onChange={(e) => {
              handleChange(e);
              setErrors((prev) => ({
                ...prev,
                puesto: validateText("Puesto", e.target.value),
              }));
            }}
            fullWidth
            required
            error={!!errors.puesto}
            helperText={errors.puesto}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            label="Teléfono"
            name="telefono"
            type="tel"
            value={aspirante.telefono}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 10);
              handleChange({
                target: {
                  name: 'telefono',
                  value: value
                }
              });
              
              setErrors(prev => ({
                ...prev,
                telefono: validatePhone(value)
              }));
            }}
            fullWidth
            required
            error={!!errors.telefono}
            helperText={errors.telefono}
            inputProps={{
              placeholder: "10 dígitos sin espacios"
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#0069cb',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0a3c70',
                },
              }
            }}
          />
        </Grid>
      </Grid>

      <Alert 
        severity="info" 
        sx={{ 
          mt: 2,
          borderRadius: 2,
          bgcolor: '#e3f2fd',
          '& .MuiAlert-icon': {
            color: '#0a3c70'
          }
        }}
      >
        El correo y la contraseña se generarán automáticamente.
      </Alert>
    </FormControl>

    <Box sx={{ mt: 4, display: "flex", gap: 2, justifyContent: "flex-end" }}>
      <Button 
        variant="outlined" 
        onClick={() => setShowForm(false)}
        sx={{
          borderRadius: 2,
          borderColor: '#0a3c70',
          color: '#0a3c70',
          px: 4,
          '&:hover': {
            borderColor: '#0069cb',
            bgcolor: 'rgba(10, 60, 112, 0.04)'
          }
        }}
      >
        Cancelar
      </Button>
      <Button 
        variant="contained" 
        onClick={handleSubmit}
        sx={{
          borderRadius: 2,
          background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
          px: 4,
          '&:hover': {
            background: 'linear-gradient(135deg, #08325c 0%, #005cb8 100%)',
            boxShadow: '0 4px 12px rgba(10, 60, 112, 0.3)'
          }
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <PersonAddIcon fontSize="small" />
          Registrar Aspirante
        </Box>
      </Button>
    </Box>
  </Box>
</Grid>
          </Box>
        )}
      </Box>
      <Footer />
    </>
  );
}

export default Aspirantes;
