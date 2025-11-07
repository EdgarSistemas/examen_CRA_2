
import { Card, CardActionArea, CardContent, Typography, Box, Grid } from '@mui/material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TimelineIcon from '@mui/icons-material/Timeline';
import CrisisAlertIcon from '@mui/icons-material/CrisisAlert';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HistoryIcon from '@mui/icons-material/History';

import GroupsIcon from '@mui/icons-material/Groups';
  
function Home() {
  return (
    <>
    <Navbar />
    <Box sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
    <Box sx={{ my: 4, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Bienvenido
      </Typography>
      <Typography variant="body1">
        Recuerda que el talento humano es el recurso más valioso de cualquier organización.
      </Typography>
    </Box>
    <Grid container spacing={4} sx={{ justifyContent: 'center', mb: 4, px: 2,  }}>
      <Grid item xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex', justifyContent: 'center', columnGap: 2, rowGap: 4, flexWrap: 'wrap' }}>  
    <Card sx={{ maxWidth: 345, bgcolor:'none', boxShadow:'none' }}>
     
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TimelineIcon 
            sx={{ fontSize: 40, color: '#1d72e0ff' }}
            />
           Misión
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          En Capital Humano CH, nuestra misión es transformar la gestión del talento humano mediante soluciones innovadoras que impulsen el desarrollo organizacional y el bienestar de los empleados.
          </Typography>
        </CardContent>
      
    </Card>
   <Card sx={{ maxWidth: 345, bgcolor:'none', boxShadow:'none' }}>
    <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CrisisAlertIcon
            sx={{ fontSize: 40, color: '#1D4578' }}
            />
           Visión
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            La visión de Capital Humano CH es ser líderes en el sector de gestión del talento humano, reconocidos por nuestra capacidad para transformar organizaciones a través de prácticas innovadoras y centradas en las personas.
          </Typography>
        </CardContent>
      
    </Card>
    <Card sx={{ maxWidth: 345, bgcolor:'none', boxShadow:'none' }}>
      
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FavoriteIcon
            sx={{ fontSize: 40, color: '#ff90baff' }}
            />
          Valores
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Los Valores de Capital Humano CH incluyen Integridad, Innovación, Colaboración, Excelencia y Compromiso con el desarrollo humano y organizacional.
          </Typography>
        </CardContent>
     
    </Card>
      </Grid>
    </Grid>

<Box sx={{ py: 8, bgcolor: 'background.paper' }}>
  <Grid container spacing={6} sx={{ px: 4, maxWidth: 'lg', margin: '0 auto' }}>
    
  
    <Grid item xs={12} md={4}>
      <Box sx={{ textAlign: 'center', height: '100%' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <HistoryIcon 
            sx={{ fontSize: 50, color: '#1d72e0ff', bgcolor: '#f0f7ff', p: 1, borderRadius: 2 }}
          />
        </Box>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1D4578' }}>
          Nuestra Historia
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
          Fundada en 2010, Capital Humano CH nació de la visión de revolucionar la gestión del talento. 
          Comenzamos como un pequeño equipo de especialistas en RH y hoy somos referentes en el sector, 
          habiendo transformado más de 200 organizaciones mediante estrategias centradas en las personas.
        </Typography>
      </Box>
    </Grid>

 
   

   
    <Grid item xs={12} md={4}>
      <Box sx={{ textAlign: 'center', height: '100%' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <GroupsIcon 
            sx={{ fontSize: 50, color: '#ff90baff', bgcolor: '#fff0f7', p: 1, borderRadius: 2 }}
          />
        </Box>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1D4578' }}>
          Nuestro Enfoque
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
          Creemos que el capital humano es el activo más valioso. Nuestra metodología se basa en 
          entender las necesidades únicas de cada organización y desarrollar estrategias personalizadas 
          que potencien el talento, fomenten el crecimiento y construyan equipos de alto desempeño.
        </Typography>
      </Box>
    </Grid>

  </Grid>
</Box>

    </Box>

    <Footer />
    </>
  );
}
export default Home;