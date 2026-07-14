import { createTables } from "../models/installModel.js";

export async function installDatabase(req, res) {

    try {

        await createTables();

        res.send("All tables created successfully.");

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

}