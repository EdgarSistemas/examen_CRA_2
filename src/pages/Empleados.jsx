import React, { useEffect, useReducer, useState } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { empleadoService } from "../services/APIServices";
import {
  empleadoReducer,
  empleadoInitialState,
  EMPLEADO_ACTIONS,
} from "../reducers/empleadoReducer";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import EditIcon from '@mui/icons-material/Edit';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';

const Empleados = () => {
  const [state, dispatch] = useReducer(empleadoReducer, empleadoInitialState);
  const [openModal, setOpenModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmpleado, setSelectedEmpleado] = useState({
    nombre: "",
    apellido_Paterno: "",
    apellido_Materno: "",
    puesto: "",
    salario: "",
    telefono: "",
  });
// === VALIDACIONES ===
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

  // === CARGAR EMPLEADOS ===
  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        const data = await empleadoService.getEmpleados();
        dispatch({ type: EMPLEADO_ACTIONS.SET_EMPLEADOS, payload: data });
      } catch (error) {
        console.error("Error cargando empleados:", error);
        Swal.fire("Error", "No se pudieron cargar los empleados", "error");
      }
    };
    fetchEmpleados();
  }, []);

  // === FILTRO POR NOMBRE ===
  const filteredEmpleados = state.empleados.filter((empleado) =>
    empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // === ABRIR MODAL ===
  const handleOpenModal = (empleado = null) => {
    if (empleado) {
      setEditMode(true);
      setSelectedEmpleado(empleado);
    } else {
      setEditMode(false);
      setSelectedEmpleado({
        nombre: "",
        apellido_Paterno: "",
        apellido_Materno: "",
        puesto: "",
        salario: "",
        telefono: "",
      });
    }
    setOpenModal(true);
  };

  // === CERRAR MODAL ===
  const handleCloseModal = () => setOpenModal(false);

  // === GUARDAR (CREAR O EDITAR) ===
  const handleSave = async () => {
    try {
      if (!selectedEmpleado.nombre || !selectedEmpleado.puesto) {
        Swal.fire("Campos incompletos", "El nombre y puesto son obligatorios", "warning");
        return;
      }

      if (selectedEmpleado?.id) {
        // 🔹 Actualizar empleado existente
        const updated = await empleadoService.updateEmpleado(
          selectedEmpleado.id,
          selectedEmpleado
        );
        dispatch({ type: EMPLEADO_ACTIONS.UPDATE_EMPLEADO, payload: updated });

        Swal.fire({
          title: "Empleado actualizado ✅",
          text: `${updated.nombre} ha sido actualizado correctamente.`,
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
        });
      } else {
        // 🔹 Crear nuevo empleado con correo/contraseña generados
        const nombreLimpio = (selectedEmpleado.nombre || "")
          .trim()
          .split(" ")[0]
          .toLowerCase();
        const correoGenerado = `${nombreLimpio}@talento.com`;
        const contrasenaGenerada = `${nombreLimpio}CH2025`;

        const nuevoEmpleado = {
          ...selectedEmpleado,
          email: correoGenerado,
          password: contrasenaGenerada,
          tipo_Usuario: "Empleado",
        };

        const nuevo = await empleadoService.createEmpleado(nuevoEmpleado);
        dispatch({ type: EMPLEADO_ACTIONS.ADD_EMPLEADO, payload: nuevo });

        Swal.fire({
          title: "Empleado registrado 🎉",
          html: `
            <p><b>Correo:</b> ${correoGenerado}</p>
            <p><b>Contraseña:</b> ${contrasenaGenerada}</p>
            <p><b>Tipo de usuario:</b> Empleado</p>
          `,
          icon: "success",
        });
      }

      // 🔹 Cerrar modal y limpiar
      setOpenModal(false);
      setEditMode(false);
      setSelectedEmpleado({
        nombre: "",
        apellido_Paterno: "",
        apellido_Materno: "",
        puesto: "",
        salario: "",
        telefono: "",
      });
    } catch (error) {
      console.error("Error en handleSave:", error);
      Swal.fire("Error", "Ocurrió un error al guardar el empleado", "error");
    }
  };

  // === ELIMINAR EMPLEADO ===
  const handleDelete = async (id) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede deshacer.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await empleadoService.deleteEmpleado(id);
        dispatch({ type: EMPLEADO_ACTIONS.DELETE_EMPLEADO, payload: id });

        Swal.fire({
          title: "Eliminado",
          text: "El empleado ha sido eliminado correctamente.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("Error eliminando empleado:", error);
      Swal.fire("Error", "No se pudo eliminar el empleado", "error");
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 4 }}>
        {/* === TÍTULO Y BOTÓN === */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            Gestión de Empleados
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => handleOpenModal()}
          >
            Agregar Empleado
          </Button>
        </Box>

        {/* === BUSCADOR === */}
        <Box sx={{ mt: 3, mb: 2 }}>
          <TextField
            label="Buscar por nombre"
            variant="outlined"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Box>

        {/* === TABLA === */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>ID</TableCell>
                <TableCell sx={{ color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ color: "white" }}>Apellido Paterno</TableCell>
                <TableCell sx={{ color: "white" }}>Apellido Materno</TableCell>
                <TableCell sx={{ color: "white" }}>Puesto</TableCell>
                <TableCell sx={{ color: "white" }}>Salario</TableCell>
                <TableCell sx={{ color: "white" }}>Email</TableCell>
                <TableCell sx={{ color: "white" }} align="center">
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmpleados.length > 0 ? (
                filteredEmpleados.map((empleado) => (
                  <TableRow key={empleado.id}>
                    <TableCell>{empleado.id}</TableCell>
                    <TableCell>{empleado.nombre}</TableCell>
                    <TableCell>{empleado.apellido_Paterno}</TableCell>
                    <TableCell>{empleado.apellido_Materno}</TableCell>
                    <TableCell>{empleado.puesto}</TableCell>
                    <TableCell>{empleado.salario}</TableCell>
                    <TableCell>{empleado.email}</TableCell>
                    <TableCell align="center">
                      <Button
                        size="small"
                        variant="outlined"
                        color="info"
                        onClick={() => handleOpenModal(empleado)}
                        sx={{ mr: 1 }}
                      >
                        Editar
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        onClick={() => handleDelete(empleado.id)}
                      >
                        Eliminar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No se encontraron empleados
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* === MODAL === */}
<Dialog 
  open={openModal} 
  onClose={handleCloseModal} 
  fullWidth
  maxWidth="md"
  PaperProps={{
    sx: {
      borderRadius: 3,
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    }
  }}
>
  <Box sx={{
    background: 'linear-gradient(135deg, #0a3c70 0%, #00509D 100%)',
    color: 'white',
    py: 2,
    px: 3
  }}>
    <DialogTitle sx={{ 
      color: 'white', 
      p: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 1
    }}>
      {editMode ? (
        <>
          <EditIcon />
          Editar Empleado
        </>
      ) : (
        <>
          <PersonAddIcon />
          Agregar Nuevo Empleado
        </>
      )}
    </DialogTitle>
  </Box>

  <DialogContent sx={{ p: 4 }}>
    <Grid container spacing={3}>
      {Object.keys(selectedEmpleado).map(
        (key) =>
          key !== "id" && (
            <Grid item xs={12} sm={6} key={key}>
              <TextField
                margin="dense"
                label={
                  key.replace("_", " ")
                    .replace(/\b\w/g, l => l.toUpperCase())
                }
                fullWidth
                variant="outlined"
                value={selectedEmpleado[key]}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedEmpleado({
                    ...selectedEmpleado,
                    [key]: val,
                  });

                  // validar en cada cambio
                  const labelText = key.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase());
                  let validationError = "";
                  if (key.toLowerCase().includes("telefono")) {
                    validationError = validatePhone(val);
                  } else if (
                    ["nombre", "apellido_Paterno", "apellido_Materno", "puesto"].includes(key)
                  ) {
                    validationError = validateText(labelText, val);
                  } else {
                    validationError = "";
                  }
                  setErrors((prev) => ({ ...prev, [key]: validationError }));
                }}
                onBlur={(e) => {
                  // doble validación al perder foco
                  const val = e.target.value;
                  const labelText = key.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase());
                  let validationError = "";
                  if (key.toLowerCase().includes("telefono")) {
                    validationError = validatePhone(val);
                  } else if (
                    ["nombre", "apellido_Paterno", "apellido_Materno", "puesto"].includes(key)
                  ) {
                    validationError = validateText(labelText, val);
                  } else {
                    validationError = "";
                  }
                  setErrors((prev) => ({ ...prev, [key]: validationError }));
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover fieldset': {
                      borderColor: '#0a3c70',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#0069cb',
                    },
                  }
                }}
                // Validaciones específicas por campo
                type={
                  key.toLowerCase().includes('email') ? 'email' :
                  key.toLowerCase().includes('telefono') ? 'tel' :
                  key.toLowerCase().includes('salario') ? 'number' :
                  'text'
                }
                inputProps={{
                  ...(key.toLowerCase().includes('telefono') && { 
                    pattern: "[0-9]{10}",
                    maxLength: 10 
                  }),
                  ...(key.toLowerCase().includes('salario') && { 
                    min: 0,
                    step: "0.01"
                  })
                }}
                error={Boolean(errors[key])}
                helperText={errors[key] || ""}
              />
            </Grid>
          )
      )}
    </Grid>
  </DialogContent>

  <DialogActions sx={{ 
    px: 4, 
    pb: 3,
    gap: 1
  }}>
    <Button 
      onClick={handleCloseModal}
      variant="outlined"
      sx={{
        borderRadius: 2,
        borderColor: '#0a3c70',
        color: '#0a3c70',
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
      onClick={handleSave}
      sx={{
        borderRadius: 2,
        background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
        '&:hover': {
          background: 'linear-gradient(135deg, #0a3c70 0%, #00509D 100%)',
          boxShadow: '0 4px 12px rgba(10, 60, 112, 0.3)'
        }
      }}
    >
      {editMode ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SaveIcon fontSize="small" />
          Actualizar
        </Box>
      ) : (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AddIcon fontSize="small" />
          Guardar
        </Box>
      )}
    </Button>
  </DialogActions>
</Dialog>
      </Box>
    </>
  );
};

export default Empleados;
