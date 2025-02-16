const { publications } = require('../db/alquileres');
const Publication = require('../models/publication');

class PublicationsService {
    async getAllPublications() {
        /* return new Promise((resolve) => {
            console.log(`El método comenzó y tardará 30 segundos...`);

            setTimeout(() => {
                console.log("El método ha terminado.");
                resolve(publications); // Resolver la promesa con un valor
            }, 1 * 1000); */

        return publications
    };

    async getPublicationById(id) {
        var publicationFinded = publications.find(publication => publication.id === id);
        return publicationFinded;
    }

    async createPublication(type, country, city, address, services, capacity, price, checkIn, checkOut) {
        var publication = new Publication(type, country, city, address, services, capacity, price, checkIn, checkOut);
        publications.push(publication);

        return publication;
    }
}

module.exports = new PublicationsService();