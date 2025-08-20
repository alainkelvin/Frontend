import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  TextField, Grid, MenuItem, 
  FormControl, InputLabel, Select 
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Typography, Button } from '@mui/material';

const CarteForm = ({ carte, onSave }) => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    nom_pere: '',
    prenom_pere: '',
    nom_mere: '',
    prenom_mere: '',
    province: '',
    lieu_naissance: '',
    date_naissance: new Date(),
    etat_civil: '',
    activite: '',
    photo: null,
    type_carte: 'original',
    numero_carte: '',
    date_reception: new Date(),
    donneur_nom: '',
    donneur_fonction: '',
  });

  const [photoPreview, setPhotoPreview] = useState(null);

  useEffect(() => {
    if (carte) {
      setFormData({
        ...carte,
        date_naissance: new Date(carte.date_naissance),
        date_reception: new Date(carte.date_reception),
      });
      if (carte.photo) {
        setPhotoPreview(`http://localhost:8000${carte.photo}`);
      }
    }
  }, [carte]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, photo: file });
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleDateChange = (date, field) => {
    setFormData({ ...formData, [field]: date });
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  
  const data = new FormData();
  
  // Tous les champs obligatoires
  data.append('nom', formData.nom);
  data.append('prenom', formData.prenom);
  data.append('nom_pere', formData.nom_pere);
  data.append('prenom_pere', formData.prenom_pere);
  data.append('nom_mere', formData.nom_mere);
  data.append('prenom_mere', formData.prenom_mere);
  data.append('province', formData.province);
  data.append('lieu_naissance', formData.lieu_naissance);
  data.append('date_naissance', formData.date_naissance.toISOString().split('T')[0]);
  data.append('etat_civil', formData.etat_civil);
  data.append('activite', formData.activite);
  data.append('type_carte', formData.type_carte);
  data.append('numero_carte', formData.numero_carte);
  data.append('date_reception', formData.date_reception.toISOString().split('T')[0]);
  data.append('donneur_nom', formData.donneur_nom);
  data.append('donneur_fonction', formData.donneur_fonction);
  
  if (formData.photo) {
    data.append('photo', formData.photo);
  }

  try {
    const response = await axios.post('http://localhost:8000/api/cartes/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log("Success:", response.data);
    onSave();
  } catch (error) {
    console.error("Detailed error:", {
      request: error.config.data,
      response: error.response?.data
    });
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Face 1</Typography>
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Prénom"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Nom du père"
            name="nom_pere"
            value={formData.nom_pere}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Prénom du père"
            name="prenom_pere"
            value={formData.prenom_pere}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Nom de la mère"
            name="nom_mere"
            value={formData.nom_mere}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Prénom de la mère"
            name="prenom_mere"
            value={formData.prenom_mere}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Province"
            name="province"
            value={formData.province}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Lieu de naissance"
            name="lieu_naissance"
            value={formData.lieu_naissance}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date de naissance"
              value={formData.date_naissance}
              onChange={(date) => handleDateChange(date, 'date_naissance')}
              renderInput={(params) => <TextField {...params} fullWidth required />}
            />
          </LocalizationProvider>
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="État civil"
            name="etat_civil"
            value={formData.etat_civil}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Activité"
            name="activite"
            value={formData.activite}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="photo-upload"
            type="file"
            onChange={handleFileChange}
          />
          <label htmlFor="photo-upload">
            <Button variant="contained" component="span">
              Uploader Photo
            </Button>
          </label>
          {photoPreview && (
            <img 
              src={photoPreview} 
              alt="Preview" 
              style={{ width: '100px', height: '120px', marginTop: '10px' }}
            />
          )}
        </Grid>
        
        <Grid item xs={12}>
          <Typography variant="h6">Face 2</Typography>
        </Grid>
        
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Type de carte</InputLabel>
            <Select
              name="type_carte"
              value={formData.type_carte}
              onChange={handleChange}
              required
            >
              <MenuItem value="original">Original</MenuItem>
              <MenuItem value="duplicata">Duplicata</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Numéro de carte"
            name="numero_carte"
            value={formData.numero_carte}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date de réception"
              value={formData.date_reception}
              onChange={(date) => handleDateChange(date, 'date_reception')}
              renderInput={(params) => <TextField {...params} fullWidth required />}
            />
          </LocalizationProvider>
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Nom du donneur"
            name="donneur_nom"
            value={formData.donneur_nom}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Fonction du donneur"
            name="donneur_fonction"
            value={formData.donneur_fonction}
            onChange={handleChange}
            required
          />
        </Grid>
        
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">
            Enregistrer
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default CarteForm;