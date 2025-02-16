const Publication = require('../models/publication');

const db = {
    publications: [
        new Publication('HOUSE', 'ES', 'Madrid', 'Calle de la Virgen de la Peña, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date()),
        new Publication('BARBECUE', 'AR', 'Buenos Aires', 'SIEMPRE, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date())
    ]
}


module.exports = db