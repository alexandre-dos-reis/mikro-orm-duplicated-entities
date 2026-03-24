import { MikroORM } from "@mikro-orm/sqlite";
import { User } from "./entities.js";

await MikroORM.init({
  dbName: ":memory:",
  entities: [User],
  debug: true,
  allowGlobalContext: true, // only for testing
});

// console.log(orm);
