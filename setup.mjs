import { randomBytes } from "node:crypto";
import { writeFileSync, existsSync } from "node:fs";
const password = randomBytes(24).toString("hex");
if (!existsSync(".env"))
  writeFileSync(
    ".env",
    `POSTGRES_PASSWORD=${password}
DATABASE_URL=postgresql://central:${password}@127.0.0.1:5446/central?schema=public
BETTER_AUTH_SECRET=${randomBytes(48).toString("hex")}
BETTER_AUTH_URL=http://localhost:3020
`,
    { flag: "wx", mode: 0o600 },
  );
