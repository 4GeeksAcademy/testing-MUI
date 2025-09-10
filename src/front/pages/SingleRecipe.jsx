import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Box, CircularProgress, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';
import api from '../services/api';

const SingleRecipe = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const data = await api.getRecipe(id);
                setRecipe(data);
            } catch (error) {
                console.error("Error fetching recipe:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRecipe();
    }, [id]);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (!recipe) {
        return (
            <Container>
                <Typography variant="h6">Recipe not found.</Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Paper elevation={3} style={{ padding: '2rem', marginTop: '2rem' }}>
                <Typography variant="h3" component="h1" gutterBottom>
                    {recipe.title}
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                    {recipe.description}
                </Typography>
                <img src={recipe.primary_image_url || 'https://via.placeholder.com/400x250'} alt={recipe.title} style={{ width: '100%', height: 'auto', marginBottom: '2rem' }} />

                <Typography variant="h5" component="h2" gutterBottom>
                    Ingredients
                </Typography>
                <List>
                    {recipe.ingredients.map((ing, index) => (
                        <ListItem key={index}>
                            <ListItemText primary={`${ing.quantity} ${ing.unit} ${ing.ingredient}`} />
                        </ListItem>
                    ))}
                </List>

                <Divider style={{ margin: '2rem 0' }} />

                <Typography variant="h5" component="h2" gutterBottom>
                    Instructions
                </Typography>
                <List>
                    {recipe.instructions.map((step, index) => (
                        <ListItem key={index}>
                            <ListItemText primary={`${index + 1}. ${step}`} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Container>
    );
};

export default SingleRecipe;
