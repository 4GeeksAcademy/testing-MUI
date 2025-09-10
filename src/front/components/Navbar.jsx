import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
	const { isAuthenticated, logout } = useAuth();

	return (
		<AppBar position="static">
			<Toolbar>
				<Typography variant="h6" style={{ flexGrow: 1 }}>
					<Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
						TasteBook
					</Link>
				</Typography>
				<Button color="inherit" component={Link} to="/recipes">
					Recipes
				</Button>
				{isAuthenticated() ? (
					<>
						<Button color="inherit" component={Link} to="/create-recipe">
							Create Recipe
						</Button>
						<Button color="inherit" onClick={logout}>
							Logout
						</Button>
					</>
				) : (
					<>
						<Button color="inherit" component={Link} to="/login">
							Login
						</Button>
						<Button color="inherit" component={Link} to="/signup">
							Sign Up
						</Button>
					</>
				)}
			</Toolbar>
		</AppBar>
	);
};

export default Navbar;
