import mongoose from "mongoose";
import Role from "../models/role.model";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/myUsers");
    console.log("Database connected");

    await seedRoles();

  } catch (error) {
    console.error("DB connection error:", error);
    process.exit(1);
  }
};

const seedRoles = async () => {
  const count = await Role.countDocuments();

  if (count === 0) {
    await Role.insertMany([
      { name: "DIRECTOR" },
      { name: "SCIENTIST" },
      { name: "ENGINEER" },
      { name: "COMMUNICATION" },
      { name: "PUBLIC" },
    ]);

    console.log("Roles seeded");
  }
};
