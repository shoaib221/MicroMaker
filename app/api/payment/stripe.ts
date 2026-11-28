import Stripe from "stripe";
import { envVar } from "@/config/env";


export const stripe = new Stripe( envVar.stripeKey , {
    apiVersion: "2024-06-20",
});

