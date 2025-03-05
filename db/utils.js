// In src/database/utils.js
const fs = require("fs");

const save = (DB) => {
    fs.writeFileSync("./db/db.alquileres.json", JSON.stringify(DB, null, 2), {
        encoding: "utf-8",
    });
};

module.exports = { save };