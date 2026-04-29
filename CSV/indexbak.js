import postgres from "postgres";
import fs from "fs";
import csv from "csv-parser";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL;
console.log(connectionString);
const sql = postgres(connectionString);

let firstRow = true;

fs.createReadStream("./data.csv")
  .pipe(csv())

  .on("data", async (data) => {
    // Debug first row only
    if (firstRow) {
      console.log("DEBUG - Keys:", Object.keys(data));
      console.log("DEBUG - Full object:", data);
      firstRow = false;
    }

    console.log(
      `✓ Row ${data.id}: ${data.first_name}, ${data.last_name}, ${data.email}, ${data.gender}`
    );

    try {
      await sql`
        INSERT INTO users (id, first_name, last_name, email, gender, avatar)
        VALUES (${data.id}, ${data.first_name}, ${data.last_name}, ${data.email}, ${data.gender}, ${data.avatar})
      `;
    } catch (err) {
      console.error("Errore insert:", err);
    }
  })

  .on("end", async () => {
    console.log("✓ File letto completamente");
    /* await sql.end();
    console.log("✓ Connessione al database chiusa"); */
  });
