import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Typography, Grid, Card, CardMedia, CardContent, Button, TextField, Box } from '@mui/material';
import api from '../services/api';

const Recipes = () => {
    const [recipes, setRecipes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchRecipes = async () => {
            const data = await api.getRecipes();
            setRecipes(data.recipes || []);
        };
        fetchRecipes();
    }, []);

    const filteredRecipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Container>
            <Typography variant="h3" component="h1" gutterBottom>
                All Recipes
            </Typography>
            <Box mb={4}>
                <TextField
                    fullWidth
                    label="Search for a recipe"
                    variant="outlined"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </Box>
            <Grid container spacing={4}>
                {filteredRecipes.map((recipe) => (
                    <Grid item key={recipe.recipe_id} xs={12} sm={6} md={4}>
                        <Card>
                            <CardMedia
                                component="img"
                                height="140"
                                image={recipe.primary_image_url || "https://via.placeholder.com/150"}
                                alt={recipe.title}
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    {recipe.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {recipe.description}
                                </Typography>
                                <Button size="small" component={Link} to={`/recipe/${recipe.recipe_id}`}>
                                    View Recipe
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default Recipes;
