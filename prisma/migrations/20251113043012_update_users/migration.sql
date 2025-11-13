/*
  Warnings:

  - Added the required column `password` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPERADMIN', 'KADIV', 'DEPT_HEAD', 'STAFF');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "password" TEXT NOT NULL;
