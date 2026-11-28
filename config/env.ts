const getEnv = (key: string) =>
{
    const value: string = process.env[key] ?? "";
    if (!value)
        throw Error(`Missing env variable: ${ key }`);
    return value;
}


export const envVar = {
    nodeEnv: getEnv("NODE_ENV") ?? "production",

    port: Number(getEnv("PORT") ?? 3000),

    appUrl: getEnv("APP_URL") ?? "",

    databaseUrl: getEnv("DATABASE_URL") ?? "",

    jwtSecret: getEnv("JWT_SECRET") ?? "",

    
    stripeKey: getEnv("STRIPE_KEY"),

    cloudinary: {
        cloudName: getEnv("CLOUDINARY_CLOUD_NAME") ?? "",
        apiKey: getEnv("CLOUDINARY_API_KEY") ?? "",
        apiSecret: getEnv("CLOUDINARY_API_SECRET") ?? "",
    },
} as const;