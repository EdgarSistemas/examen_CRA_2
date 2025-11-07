import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import {
  Box,Typography,FormControl,Grid,RadioGroup,FormControlLabel,Radio,Button,Card,CardContent,CardHeader, Container, LinearProgress,  Stepper,  Step,  StepLabel,  Paper,} from "@mui/material";
import {
  NavigateNext,
  NavigateBefore,
  Quiz,
  Timer,
  Psychology
} from "@mui/icons-material";

function Evaluacion() {
  // PREGUNTAS 
  const questions = [
    { id: 1, text: "1.- ¿En qué planeta vivimos?", options: ["Marte", "Venus", "Tierra"], answer: "Tierra" },
    { id: 2, text: "2.- ¿Cuánto es 2 + 2?", options: ["3", "4", "5"], answer: "4" },
    { id: 3, text: "3.- ¿Cuál es el color del cielo?", options: ["Rojo", "Azul", "Verde"], answer: "Azul" },
    { id: 4, text: "4.- ¿Qué animal ladra?", options: ["Gato", "Perro", "Vaca"], answer: "Perro" },
    { id: 5, text: "5.- ¿Cuál es la capital de México?", options: ["Guadalajara", "CDMX", "Monterrey"], answer: "CDMX" },
    { id: 6, text: "6.- ¿Qué día sigue al lunes?", options: ["Domingo", "Martes", "Viernes"], answer: "Martes" },
    { id: 7, text: "7.- ¿Cuántos meses tiene un año?", options: ["10", "12", "11"], answer: "12" },
    { id: 8, text: "8.- ¿Qué usamos para ver?", options: ["Orejas", "Ojos", "Nariz"], answer: "Ojos" },
    { id: 9, text: "9.- ¿Qué es H2O?", options: ["Agua", "Oxígeno", "Aire"], answer: "Agua" },
    { id: 10, text: "10.- ¿Cuál es el número después del 9?", options: ["8", "10", "11"], answer: "10" },
  ];

  // ESTADOS 
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(120); 
  const [examFinished, setExamFinished] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  // Configuración de paginación (4 preguntas por página)
  const questionsPerPage = 4;
  const totalPages = Math.ceil(questions.length / questionsPerPage);

  // Obtener preguntas de la página actual
  const currentQuestions = questions.slice(
    currentPage * questionsPerPage,
    (currentPage + 1) * questionsPerPage
  );

  // TEMPORIZADOR 
  useEffect(() => {
    if (examFinished) return;
    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, examFinished]);

  // MANEJAR RESPUESTAS 
  const handleAnswerChange = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  // NAVEGACIÓN
  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // FINALIZAR EXAMEN
  const handleFinish = async () => {
    setExamFinished(true);

    // Validar que todas estén contestadas
    const unanswered = questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0 && timeLeft > 0) {
      const result = await Swal.fire({
        icon: "warning",
        title: "Faltan preguntas",
        text: `Aún te faltan ${unanswered.length} preguntas por responder. ¿Estás seguro de que quieres finalizar?`,
        showCancelButton: true,
        confirmButtonText: "Sí, finalizar",
        cancelButtonText: "Continuar",
      });

      if (!result.isConfirmed) {
        setExamFinished(false);
        return;
      }
    }

    // Calcular respuestas correctas
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) correctCount++;
    });

    const user = JSON.parse(localStorage.getItem("user"));
    // Crear objeto resultado
    const examen = {
      aspiranteId: user?.id || 0,
      tipoExamen: "Psicometrico",
      fechaRealizacion: new Date().toISOString(),
      resultado: correctCount.toString(),
    };

    // Guardar en la BD
    try {
      const response = await fetch("https://localhost:7294/api/Examen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(examen),
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Examen finalizado 🧠",
          html: `
            <p><b>Preguntas correctas:</b> ${correctCount} / ${questions.length}</p>
            <p><b>Calificación:</b> ${(correctCount / questions.length * 100).toFixed(1)}%</p>
            <p><b>Tiempo restante:</b> ${timeLeft} segundos</p>
          `,
          background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
          color: 'white',
          confirmButtonColor: '#0069cb'
        });
      } else {
        Swal.fire("Error", "No se pudo registrar el resultado.", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Ocurrió un problema al conectar con el servidor.", "error");
    }
  };

  // REINICIAR EXAMEN 
  const handleReset = () => {
    setAnswers({});
    setTimeLeft(120);
    setExamFinished(false);
    setCurrentPage(0);
  };

  // FORMATO TIEMPO 
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          backgroundAttachment: 'fixed',
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4
        }}
      >
        <Container maxWidth="md">
          <Card sx={{ 
            boxShadow: '0 8px 32px rgba(10, 60, 112, 0.2)',
            borderRadius: 3,
            overflow: 'hidden'
          }}>
            {/* Header con gradiente */}
            <Box sx={{
              background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
              color: 'white',
              py: 2
            }}>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Psychology sx={{ fontSize: 32 }} />
                    <Box>
                      <Typography variant="h5" fontWeight="bold">
                        Evaluación Psicométrica
                      </Typography>
                      <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                        Duración: 2 minutos • {questions.length} preguntas
                      </Typography>
                    </Box>
                  </Box>
                }
                sx={{ color: 'white', pb: 0 }}
              />
            </Box>

            <CardContent sx={{ p: 4 }}>
              {!examFinished ? (
                <>
                  {/* Barra de tiempo */}
                  <Paper 
                    elevation={1} 
                    sx={{ 
                      p: 2, 
                      mb: 3, 
                      background: 'linear-gradient(135deg, #f8fbff 0%, #f0f7ff 100%)',
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Timer sx={{ color: '#0a3c70' }} />
                        <Typography variant="h6" fontWeight="bold" color="#0a3c70">
                          Tiempo restante: {formatTime(timeLeft)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="textSecondary">
                        Página {currentPage + 1} de {totalPages}
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(timeLeft / 120) * 100} 
                      sx={{ 
                        height: 8, 
                        borderRadius: 4,
                        bgcolor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
                          borderRadius: 4
                        }
                      }} 
                    />
                  </Paper>

                  {/* Stepper */}
                  <Stepper activeStep={currentPage} sx={{ mb: 4 }}>
                    {Array.from({ length: totalPages }).map((_, index) => (
                      <Step key={index}>
                        <StepLabel>{`Parte ${index + 1}`}</StepLabel>
                      </Step>
                    ))}
                  </Stepper>

                  {/* Preguntas */}
                  <FormControl fullWidth>
                    <Grid container spacing={3}>
                      {currentQuestions.map((q) => (
                        <Grid item xs={12} key={q.id}>
                          <Paper 
                            elevation={1} 
                            sx={{ 
                              p: 3, 
                              border: '1px solid',
                              borderColor: answers[q.id] ? '#0069cb' : '#e0e0e0',
                              bgcolor: answers[q.id] ? '#f0f7ff' : 'white',
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <Typography variant="h6" fontWeight="medium" sx={{ mb: 2, color: '#0a3c70' }}>
                              {q.text}
                            </Typography>
                            <RadioGroup
                              value={answers[q.id] || ""}
                              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            >
                              <Grid container spacing={1}>
                                {q.options.map((opt) => (
                                  <Grid item xs={12} sm={4} key={opt}>
                                    <FormControlLabel 
                                      value={opt} 
                                      control={
                                        <Radio 
                                          sx={{
                                            color: '#0069cb',
                                            '&.Mui-checked': {
                                              color: '#0a3c70',
                                            },
                                          }}
                                        />
                                      } 
                                      label={opt}
                                      sx={{
                                        border: '1px solid #e0e0e0',
                                        borderRadius: 2,
                                        px: 2,
                                        py: 1,
                                        m: 0,
                                        '&:hover': {
                                          bgcolor: '#f5f5f5'
                                        }
                                      }}
                                    />
                                  </Grid>
                                ))}
                              </Grid>
                            </RadioGroup>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </FormControl>

                  {/* Navegación */}
                  <Box sx={{ 
                    mt: 4, 
                    display: "flex", 
                    gap: 2, 
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <Button 
                      variant="outlined" 
                      onClick={handlePrevious}
                      disabled={currentPage === 0}
                      startIcon={<NavigateBefore />}
                      sx={{
                        borderRadius: 2,
                        borderColor: '#0a3c70',
                        color: '#0a3c70',
                        px: 3,
                        '&:hover': {
                          borderColor: '#0069cb',
                          bgcolor: 'rgba(10, 60, 112, 0.04)'
                        }
                      }}
                    >
                      Anterior
                    </Button>

                    {currentPage === totalPages - 1 ? (
                      <Button 
                        variant="contained" 
                        onClick={handleFinish}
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
                          <Quiz fontSize="small" />
                          Finalizar Examen
                        </Box>
                      </Button>
                    ) : (
                      <Button 
                        variant="contained" 
                        onClick={handleNext}
                        endIcon={<NavigateNext />}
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
                        Siguiente
                      </Button>
                    )}

                    <Button 
                      variant="outlined" 
                      color="secondary" 
                      onClick={handleReset}
                      sx={{
                        borderRadius: 2,
                        borderColor: '#ff6b6b',
                        color: '#ff6b6b',
                        px: 3,
                        '&:hover': {
                          borderColor: '#ff5252',
                          bgcolor: 'rgba(255, 107, 107, 0.04)'
                        }
                      }}
                    >
                      Reiniciar
                    </Button>
                  </Box>
                </>
              ) : (
                <Box sx={{ textAlign: "center", py: 6 }}>
                  <Psychology sx={{ fontSize: 64, color: '#0a3c70', mb: 2 }} />
                  <Typography variant="h5" fontWeight="bold" color="#0a3c70" gutterBottom>
                    Examen Completado
                  </Typography>
                  <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                    ¡Gracias por participar en la evaluación psicométrica!
                  </Typography>
                  <Button 
                    variant="contained" 
                    onClick={handleReset}
                    sx={{
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #0a3c70 0%, #0069cb 100%)',
                      px: 4,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #08325c 0%, #005cb8 100%)',
                      }
                    }}
                  >
                    Realizar otro examen
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Container>
      </Box>
      <Footer />
    </>
  );
}

export default Evaluacion;