/*
  Warnings:

  - You are about to drop the column `company_address` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `company_name` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `is_active` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `city_id` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `employee_address` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `employee_email` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `employee_name` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `employee_role` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `position_id` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `full_name` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `user_ref_id` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `company_positions` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `groups` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `users_group` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[code]` on the table `companies` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `code` to the `employees` table without a default value. This is not possible if the table is not empty.
  - Added the required column `company_id` to the `employees` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `employees` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "company_positions" DROP CONSTRAINT "company_positions_fk";

-- DropForeignKey
ALTER TABLE "employees" DROP CONSTRAINT "employees_fk_1";

-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_fk_1";

-- DropForeignKey
ALTER TABLE "users_group" DROP CONSTRAINT "users_group_fk";

-- DropForeignKey
ALTER TABLE "users_group" DROP CONSTRAINT "users_group_fk_1";

-- AlterTable
ALTER TABLE "companies" DROP COLUMN "company_address",
DROP COLUMN "company_name",
DROP COLUMN "is_active",
ADD COLUMN     "code" VARCHAR(20) NOT NULL,
ADD COLUMN     "deleted_at" TIMESTAMP(0),
ADD COLUMN     "deleted_by" VARCHAR(255),
ADD COLUMN     "name" VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE "employees" DROP COLUMN "city_id",
DROP COLUMN "employee_address",
DROP COLUMN "employee_email",
DROP COLUMN "employee_name",
DROP COLUMN "employee_role",
DROP COLUMN "phone",
DROP COLUMN "position_id",
ADD COLUMN     "code" VARCHAR(50) NOT NULL,
ADD COLUMN     "company_id" UUID NOT NULL,
ADD COLUMN     "deleted_at" TIMESTAMP(0),
ADD COLUMN     "deleted_by" VARCHAR(255),
ADD COLUMN     "name" VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "full_name",
DROP COLUMN "password",
DROP COLUMN "user_ref_id",
ADD COLUMN     "address" VARCHAR(500),
ADD COLUMN     "city_id" UUID,
ADD COLUMN     "country_id" UUID,
ADD COLUMN     "deleted_at" TIMESTAMP(0),
ADD COLUMN     "deleted_by" VARCHAR(255),
ADD COLUMN     "employee_id" UUID,
ADD COLUMN     "name" VARCHAR(255) NOT NULL DEFAULT '',
ADD COLUMN     "phone" VARCHAR(50),
ADD COLUMN     "province_id" UUID;

-- DropTable
DROP TABLE "company_positions";

-- DropTable
DROP TABLE "groups";

-- DropTable
DROP TABLE "users_group";

-- CreateTable
CREATE TABLE "positions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "positions_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cities" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "province_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "cities_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provinces" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "country_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "provinces_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "countries" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "countries_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(100) NOT NULL,

    CONSTRAINT "roles_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_companies" (
    "user_id" UUID NOT NULL,
    "position_id" UUID NOT NULL,
    "company_id" UUID NOT NULL,

    CONSTRAINT "user_companies_pk" PRIMARY KEY ("user_id","position_id","company_id")
);

-- CreateTable
CREATE TABLE "user_roles" (
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "company_id" UUID NOT NULL,

    CONSTRAINT "user_roles_pk" PRIMARY KEY ("user_id","role_id","company_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "companies_un" ON "companies"("code");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_cities_fk" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_provinces_fk" FOREIGN KEY ("province_id") REFERENCES "provinces"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_countries_fk" FOREIGN KEY ("country_id") REFERENCES "countries"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_employees_fk" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_fk" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "cities" ADD CONSTRAINT "cities_provinces_fk" FOREIGN KEY ("province_id") REFERENCES "provinces"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "provinces" ADD CONSTRAINT "provinces_countries_fk" FOREIGN KEY ("country_id") REFERENCES "countries"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_companies" ADD CONSTRAINT "user_companies_users_fk" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_companies" ADD CONSTRAINT "user_companies_positions_fk" FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_companies" ADD CONSTRAINT "user_companies_companies_fk" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_users_fk" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_roles_fk" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_companies_fk" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
