import postgres from "postgres";
import fs from "fs";
import csv from "csv-parser";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL;
console.log(connectionString);
const sql = postgres(connectionString, {
  max: 10,
  idle_timeout: 30,
  connect_timeout: 10,
});

let firstRow = true;
const rows = [];
let insertedCount = 0;

// Helper: limit concurrent promises
async function runWithConcurrency(tasks, maxConcurrent = 5) {
  const results = [];
  const executing = [];

  for (const task of tasks) {
    const promise = Promise.resolve()
      .then(task)
      .then(
        (result) => executing.splice(executing.indexOf(promise), 1) && result
      );
    results.push(promise);
    executing.push(promise);

    if (executing.length >= maxConcurrent) {
      await Promise.race(executing);
    }
  }

  return Promise.all(results);
}

fs.createReadStream("./data.csv")
  .pipe(csv())

  .on("data", (data) => {
    // Map csv-parser data with consistent key access, removing BOM and quotes
    const cleanData = Object.keys(data).reduce((acc, key) => {
      const cleanKey = key.replace(/^\ufeff/, "").replace(/^["']|["']$/g, "");
      acc[cleanKey] = data[key];
      return acc;
    }, {});

    rows.push(cleanData);
  })

  .on("end", async () => {
    console.log(
      `✓ File letto completamente, ${rows.length} record da inserire...`
    );

    // Create insert tasks with concurrency limit (5 at a time)
    const tasks = rows.map((cleanData) => async () => {
      try {
        await sql`
          INSERT INTO users (id, first_name, last_name, email, gender, avatar)
          VALUES (${cleanData["id"]}, ${cleanData["first_name"]}, ${cleanData["last_name"]}, ${cleanData["email"]}, ${cleanData["gender"]}, ${cleanData["avatar"]})
        `;
        insertedCount++;
        if (insertedCount % 100 === 0) {
          console.log(`✓ Inseriti ${insertedCount}/${rows.length}`);
        }
      } catch (err) {
        console.error(`Errore insert riga ${insertedCount}:`, err.message);
      }
    });

    await runWithConcurrency(tasks, 5);
    console.log(`✓ ${insertedCount} record inseriti completamente`);
    await sql.end();
    console.log("✓ Connessione al database chiusa");
  });
