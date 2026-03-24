import { defineEntity } from "@mikro-orm/sqlite";

const userSchema = defineEntity({
  name: "UserTest",
  properties: (p) => ({
    id: p.integer().primary(),
    name: p.string(),
    email: p.string().unique(),
  }),
});

export class User extends userSchema.class {}
userSchema.setClass(User);
