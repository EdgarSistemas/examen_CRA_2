// Footer para el sitio web
import React from 'react';
import { Box, Typography } from '@mui/material';

function Footer() {
    return (
        <Box component="footer" sx={{ p: 2, backgroundColor: '#f5f5f5', textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
                &copy; {new Date().getFullYear()} Mi Sitio Web. Todos los derechos reservados.
            </Typography>
        </Box>
    );
}
export default Footer;