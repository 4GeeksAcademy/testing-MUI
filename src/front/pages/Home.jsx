import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Typography, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';
import api from "./services/api";

export const Home = () => {
	const [recipes, setRecipes] = useState([]);

	useEffect(() => {
		const fetchRecipes = async () => {
			try {
				const data = await api.getRecipes();
				setRecipes(data.recipes || []);
			} catch (error) {
				console.error("Error fetching recipes:", error);
			}
		};
		fetchRecipes();
	}, []);

	return (
		<Container>
			<Typography variant="h2" component="h1" gutterBottom>
				Welcome to TasteBook
			</Typography>
			<Typography variant="h5" component="h2" gutterBottom>
				Featured Recipes
			</Typography>
			<Grid container spacing={4}>
				{recipes.slice(0, 3).map((recipe) => (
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
									Learn More
								</Button>
							</CardContent>
						</Card>
					</Grid>
				))}
			</Grid>
			<Button variant="contained" color="primary" component={Link} to="/recipes" style={{ marginTop: '2rem' }}>
				View All Recipes
			</Button>
		</Container>
	);
};