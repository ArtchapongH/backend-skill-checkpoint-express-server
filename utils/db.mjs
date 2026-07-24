import * as pg from "pg";
const {Pool} = pg.default;

const connectionPool = new Pool({
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT) || 5432,
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || "MyPostgres#4",
    database: process.env.PGDATABASE || "Quora"
});

export default connectionPool;