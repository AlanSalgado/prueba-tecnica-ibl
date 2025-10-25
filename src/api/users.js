/**
 * Método asincrono para obtener usuario aleatorio de la API
 */
export const getRandomUser = async() => {
    try {
        const response = await fetch("https://randomuser.me/api");
        if(!response.ok) throw new Error("Error al obtener el usuario. Intente de nuevo más tarde.");
        const data = await response.json();
        return data.results[0];
    } catch(err) {
        throw new Error("Error al obtener el usuario. Intente de nuevo más tarde.");
    }
};