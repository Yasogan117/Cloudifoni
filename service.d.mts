// Type declarations for service.mjs, which is plain JavaScript so the
// prisma CLI can load it and the Next.js build can bundle it.
import type { DependencyEnd } from "@prisma/composer";
import type { ComputeService } from "@prisma/composer-prisma-cloud";
import type { PostgresBinding, PostgresContract } from "@prisma/composer-prisma-cloud/orm";
import type { Contract } from "./src/prisma/contract.js";

type Orm = PostgresContract<Contract>;

declare const service: ComputeService<
  { db: DependencyEnd<PostgresBinding<Orm>, Orm> },
  undefined,
  Record<never, never>
>;

export default service;
export declare const orm: Orm;
