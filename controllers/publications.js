const publicationsService = require('../services/publicationsService');


class PublicationsController {

    async getAllPublications(req, res) {
        var publications = await publicationsService.getAllPublications();
        return res.status(200).json(publications);
    }

    async getPublicationById(req, res) {
        var idSearched = Number(req.params.id);
        var publication = await publicationsService.getPublicationById(idSearched);

        if (!publication) { return res.status(404).json({ message: 'No se ha encontrado la propiedad' }); }

        return res.status(200).json(publication);
    }

    async createPublication(req, res) {
        var { type, country, city, address, services, capacity, price, checkIn, checkOut } = req.body;
        var publication = await publicationsService.createPublication(type, country, city, address, services, capacity, price, checkIn, checkOut);


        return res.status(201).json(publication);
    }
}
module.exports = new PublicationsController();