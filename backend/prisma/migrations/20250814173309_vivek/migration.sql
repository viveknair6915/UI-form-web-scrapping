-- CreateTable
CREATE TABLE "Submission" (
    "id" SERIAL NOT NULL,
    "aadhaar" TEXT NOT NULL,
    "aadhaar_name" TEXT NOT NULL,
    "pan" TEXT NOT NULL,
    "pincode" TEXT NOT NULL,
    "city" TEXT,
    "state" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);
