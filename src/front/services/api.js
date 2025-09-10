const BASE_URL = process.env.BACKEND_URL;

const api = {
    async signup(fullName, username, email, password) {
        const response = await fetch(`${BASE_URL}/api/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ full_name: fullName, username, email, password }),
        });
        return response.json();
    },

    async login(email, password) {
        const response = await fetch(`${BASE_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        return response.json();
    },

    async getRecipes() {
        const response = await fetch(`${BASE_URL}/api/recipes`);
        return response.json();
    },

    async getRecipe(id) {
        const response = await fetch(`${BASE_URL}/api/recipe/${id}`);
        return response.json();
    },

    async createRecipe(recipe, token) {
        const response = await fetch(`${BASE_URL}/api/new-recipe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(recipe),
        });
        return response.json();
    },
};

export default api;
