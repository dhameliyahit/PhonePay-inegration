import express from 'express';
import { config } from 'dotenv';
config();
import cors from 'cors';
import { Env, StandardCheckoutClient, StandardCheckoutPayRequest } from 'pg-sdk-node'
import _config from './config/_config.js';
import { randomUUID } from 'crypto'

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const clientId = _config.CLIENT_ID;
const clientSecret = _config.Client_Secret;
const clientVersion = 1;
const env = Env.SANDBOX; /// for prodution Env.Production

const client = StandardCheckoutClient.getInstance(clientId, clientSecret, clientVersion, env);

app.post("/create-order", async (req, res) => {
    try {
        const { amount } = req.body
        if (!amount) {
            res.json({ message: "amount Not Found" })
        }
        const baseUrl = `${req.protocol}://${req.get('host')}`;

        const merchantOrderId = randomUUID();

        const redirectUrl = `${baseUrl}/check-status?merchantOrderId=${merchantOrderId}`

        const payload = StandardCheckoutPayRequest.builder().merchantOrderId(merchantOrderId).amount(amount).redirectUrl(redirectUrl).build();

        const response = await client.pay((payload));

        return res.json({
            checkoutPageUrl: response.redirectUrl
        })


    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error", error: error.message })
    }
})


app.get("/check-status", async (req, res) => {
    try {
        const { merchantOrderId } = req.query;

        if (!merchantOrderId) {
            res.json({ message: "merchantOrderId Not Found" })
        }

        const response = await client.getOrderStatus(merchantOrderId);

        const status = response.state;

        const frontEndUrl = process.env.frontEndUrl || "http://hd-phonepay.vercel.app";

        if (status === "COMPLETED") {
            return res.redirect(`${frontEndUrl}/success`);
        } else {
            return res.redirect(`${frontEndUrl}/failed`);
        }


    } catch (error) {
        console.log(error);
        return res.json({ message: "Server Error", error: error.message })
    }
})

app.listen(5000, () => {
    console.log("Servere IS Running On : 5000")
})
