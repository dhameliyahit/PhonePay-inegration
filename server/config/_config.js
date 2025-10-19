import { config } from 'dotenv';
config();

const EnvConfig = {
    CLIENT_ID: process.env.CLIENT_ID,
    Client_Secret: process.env.Client_Secret
}
const _config = Object.freeze(EnvConfig);

export default _config