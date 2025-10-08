const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');
const app = express();
const PORT = process.env.PORT || 3000;

// Remplace par ton token de bot
const TOKEN = 'TON_TOKEN_BOT';
// Ton serveur Discord
const GUILD_ID = '1409684024515104918';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('ready', () => {
    console.log(`Bot connecté en tant que ${client.user.tag}`);
});

// API pour récupérer les membres en salon vocal
app.get('/voc', async (req, res) => {
    try {
        const guild = await client.guilds.fetch(GUILD_ID);
        await guild.members.fetch(); // pour s'assurer que tous les membres sont chargés

        const channels = guild.channels.cache.filter(c => c.type === 2); // type 2 = voice
        let result = {};

        channels.forEach(channel => {
            const members = channel.members.map(m => m.user.username);
            result[channel.name] = members;
        });

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});

client.login(TOKEN);

app.listen(PORT, () => {
    console.log(`Serveur web actif sur le port ${PORT}`);
});

