import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const CreateRecipe = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [ingredients, setIngredients] = useState([{ quantity: '', unit: '', ingredient: '' }]);
    const [instructions, setInstructions] = useState(['']);
    const { token } = useAuth();
    const navigate = useNavigate();

    const handleIngredientChange = (index, event) => {
        const values = [...ingredients];
        values[index][event.target.name] = event.target.value;
        setIngredients(values);
    };

    const handleAddIngredient = () => {
        setIngredients([...ingredients, { quantity: '', unit: '', ingredient: '' }]);
    };

    const handleInstructionChange = (index, event) => {
        const values = [...instructions];
        values[index] = event.target.value;
        setInstructions(values);
    };

    const handleAddInstruction = () => {
        setInstructions([...instructions, '']);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const recipeData = { title, description, ingredients, instructions };
        try {
            await api.createRecipe(recipeData, token);
            navigate('/');
        } catch (error) {
            console.error("Failed to create recipe", error);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box mt={4}>
                <Typography variant="h4" component="h1" gutterBottom>
                    Create a New Recipe
                </Typography>
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Title"
                        fullWidth
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        margin="normal"
                    />
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        margin="normal"
                    />

                    <Typography variant="h6" mt={2}>Ingredients</Typography>
                    {ingredients.map((ingredient, index) => (
                        <Box key={index} display="flex" gap={2} mb={1}>
                            <TextField name="quantity" label="Quantity" value={ingredient.quantity} onChange={event => handleIngredientChange(index, event)} />
                            <TextField name="unit" label="Unit" value={ingredient.unit} onChange={event => handleIngredientChange(index, event)} />
                            <TextField name="ingredient" label="Ingredient" value={ingredient.ingredient} onChange={event => handleIngredientChange(index, event)} fullWidth />
                        </Box>
                    ))}
                    <Button onClick={handleAddIngredient}>Add Ingredient</Button>

                    <Typography variant="h6" mt={2}>Instructions</Typography>
                    {instructions.map((instruction, index) => (
                        <TextField
                            key={index}
                            label={`Step ${index + 1}`}
                            fullWidth
                            multiline
                            value={instruction}
                            onChange={event => handleInstructionChange(index, event)}
                            margin="normal"
                        />
                    ))}
                    <Button onClick={handleAddInstruction}>Add Instruction</Button>

                    <Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: '2rem' }}>
                        Create Recipe
                    </Button>
                </form>
            </Box>
        </Container>
    );
};

export default CreateRecipe;
