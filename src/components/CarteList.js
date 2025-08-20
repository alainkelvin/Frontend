import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Button, 
  TextField, Dialog, DialogActions, 
  DialogContent, DialogTitle, IconButton 
} from '@mui/material';
import { Add, Edit, Delete, Visibility, Print } from '@mui/icons-material';
import CarteForm from './CarteForm';

const CarteList = () => {
  const [cartes, setCartes] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentCarte, setCurrentCarte] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartes();
  }, []);

  const fetchCartes = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/cartes/');
      setCartes(response.data);
    } catch (error) {
      console.error('Error fetching cartes:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/cartes/${id}/`);
      fetchCartes();
    } catch (error) {
      console.error('Error deleting carte:', error);
    }
  };

  const handleOpen = (carte = null) => {
    setCurrentCarte(carte);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentCarte(null);
  };

  const handleSave = () => {
    handleClose();
    fetchCartes();
  };

  const filteredCartes = cartes.filter(carte =>
    carte.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carte.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carte.numero_carte.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePrint = (id, type) => {
    window.open(`http://localhost:8000/api/cartes/${id}/pdf/${type}/`, '_blank');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <TextField
          label="Rechercher"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Ajouter
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Numéro</TableCell>
              <TableCell>Nom</TableCell>
              <TableCell>Prénom</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCartes.map((carte) => (
              <TableRow key={carte.id}>
                <TableCell>{carte.numero_carte}</TableCell>
                <TableCell>{carte.nom}</TableCell>
                <TableCell>{carte.prenom}</TableCell>
                <TableCell>{carte.type_carte}</TableCell>
                <TableCell>
                  <IconButton onClick={() => navigate(`/carte/${carte.id}`)}>
                    <Visibility color="primary" />
                  </IconButton>
                  <IconButton onClick={() => handleOpen(carte)}>
                    <Edit color="secondary" />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(carte.id)}>
                    <Delete color="error" />
                  </IconButton>
                  <IconButton onClick={() => handlePrint(carte.id, 'full')}>
                    <Print color="action" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{currentCarte ? 'Modifier' : 'Ajouter'} une Carte d'Identité</DialogTitle>
        <DialogContent>
          <CarteForm carte={currentCarte} onSave={handleSave} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Annuler</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CarteList;