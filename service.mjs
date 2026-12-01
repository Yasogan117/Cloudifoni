import { compute } from "@prisma/composer-prisma-cloud";
import nextjsBuild from "@prisma/composer/nextjs";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import contractJson from "./src/prisma/contract.json" with { type: "json" };

export const orm = dataContract(contractJson);

export default compute({
  name: "web",
  deps: { db: postgres(orm) },
  build: nextjsBuild({ module: import.meta.url, appDir: "." }),
});
