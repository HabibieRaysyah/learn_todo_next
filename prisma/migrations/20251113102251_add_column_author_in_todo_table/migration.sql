/*
  Warnings:

  - Added the required column `author` to the `Todo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `todo` ADD COLUMN `author` VARCHAR(191) NOT NULL;
