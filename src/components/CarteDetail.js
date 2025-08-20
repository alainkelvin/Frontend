import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Button, Card, CardContent, Typography, 
  Grid, Box, Tabs, Tab, //IconButton 
} from '@mui/material';
import { ArrowBack, Print } from '@mui/icons-material';
import { toPng } from 'html-to-image';
//import { jsPDF } from 'jspdf';

const CarteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [carte, setCarte] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    const fetchCarte = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/cartes/${id}/`);
        setCarte(response.data);
      } catch (error) {
        console.error('Error fetching carte:', error);
      }
    };
    fetchCarte();
  }, [id]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handlePrintPDF = (face) => {
    window.open(`http://localhost:8000/api/cartes/${id}/pdf/${face}/`, '_blank');
  };

  const handlePrintPNG = async (face) => {
    try {
      const element = document.getElementById(`carte-face-${face}`);
      const dataUrl = await toPng(element);
      
      const link = document.createElement('a');
      link.download = `carte_${carte.numero_carte}_face_${face}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error generating PNG:', error);
    }
  };

  if (!carte) return <div>Chargement...</div>;

  return (
    <div>
      <Box mb={2}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/')}
        >
          Retour
        </Button>
      </Box>

      <Tabs value={tabValue} onChange={handleTabChange}>
        <Tab label="Face 1" />
        <Tab label="Face 2" />
      </Tabs>

      <Box mt={2}>
        <Box display="flex" justifyContent="flex-end" mb={2}>
          <Button 
            variant="contained" 
            startIcon={<Print />}
            onClick={() => handlePrintPDF(tabValue === 0 ? '1' : '2')}
            sx={{ mr: 2 }}
          >
            PDF
          </Button>
          <Button 
            variant="contained" 
            startIcon={<Print />}
            onClick={() => handlePrintPNG(tabValue === 0 ? '1' : '2')}
          >
            PNG
          </Button>
        </Box>

        {tabValue === 0 && (
          <Card id="carte-face-1">
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Carte d'Identité Nationale - Face 1
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <img 
                    src={`http://localhost:8000${carte.photo}`} 
                    alt="Profil" 
                    style={{ width: '150px', height: '180px', objectFit: 'cover' }}
                  />
                </Grid>
                <Grid item xs={8}>
                  <Typography><strong>Nom:</strong> {carte.nom}</Typography>
                  <Typography><strong>Prénom:</strong> {carte.prenom}</Typography>
                  <Typography><strong>Père:</strong> {carte.nom_pere} {carte.prenom_pere}</Typography>
                  <Typography><strong>Mère:</strong> {carte.nom_mere} {carte.prenom_mere}</Typography>
                  <Typography><strong>Province:</strong> {carte.province}</Typography>
                  <Typography><strong>Lieu de naissance:</strong> {carte.lieu_naissance}</Typography>
                  <Typography><strong>Date de naissance:</strong> {new Date(carte.date_naissance).toLocaleDateString()}</Typography>
                  <Typography><strong>État civil:</strong> {carte.etat_civil}</Typography>
                  <Typography><strong>Activité:</strong> {carte.activite}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {tabValue === 1 && (
          <Card id="carte-face-2">
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Carte d'Identité Nationale - Face 2
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography><strong>Type:</strong> {carte.type_carte === 'original' ? 'Original' : 'Duplicata'}</Typography>
                  <Typography><strong>Numéro:</strong> {carte.numero_carte}</Typography>
                  <Typography><strong>Date de réception:</strong> {new Date(carte.date_reception).toLocaleDateString()}</Typography>
                  <Typography><strong>Donneur:</strong> {carte.donneur_nom}</Typography>
                  <Typography><strong>Fonction du donneur:</strong> {carte.donneur_fonction}</Typography>
                </Grid>
                <Grid item xs={6} style={{ display: 'flex', justifyContent: 'center' }}>
                  <img 
                    src={`http://localhost:8000${carte.qr_code}`} 
                    alt="QR Code" 
                    style={{ width: '150px', height: '150px' }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </Box>
    </div>
  );
};

export default CarteDetail;