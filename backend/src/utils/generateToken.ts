import jwt from "jsonwebtoken";

export const generateTokens = (id: string, email: string, role: string) => {
  const accessToken = jwt.sign(
    { id, email, role },
    process.env.JWT_SECRET!,
    { expiresIn: "15m" } // short lifespan
  );

  const refreshToken = jwt.sign(
    { id },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: "7d" } // longer lifespan
  );

  return { accessToken, refreshToken };
};
