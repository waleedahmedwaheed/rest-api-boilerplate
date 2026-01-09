import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../prismaClient.js";

export async function register(req, res) {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = await prisma.user.create({
    data: {
      email: req.body.email,
      password: hashed,
      role: req.body.role || "USER"
    }
  });

  res.json(user);
}

export async function login(req, res) {
  const user = await prisma.user.findUnique({
    where: { email: req.body.email }
  });

  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    return res.sendStatus(401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({ token });
}
