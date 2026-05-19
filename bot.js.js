require("dotenv").config();

const {
    Client,
    GatewayIntentBits,
    PermissionsBitField,
    ChannelType,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Events,
    StringSelectMenuBuilder
} = require("discord.js");

const client = new Client({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ]
});

/* CONFIG */

const config = {

    staffRole:"COLOQUE_ID_CARGO_STAFF",

    category:"COLOQUE_ID_CATEGORIA",

    logs:"COLOQUE_ID_LOGS",

    pixKey:"SUA_CHAVE_PIX",

    color:"#7a2cff"

};

/* ONLINE */

client.once("ready",()=>{

    console.log(`${client.user.tag} ONLINE`);

});

/* PAINEL */

client.on("messageCreate",async(message)=>{

    if(message.author.bot) return;

    if(message.content === "!painel"){

        const embed = new EmbedBuilder()

        .setTitle("🎫 MATÚBIA TICKET")

        .setDescription(`
Bem-vindo ao sistema Matúbia.

Escolha uma categoria abaixo.
        `)

        .setColor(config.color);

        const menu = new StringSelectMenuBuilder()

        .setCustomId("select_ticket")

        .setPlaceholder("Selecione")

        .addOptions([
            {
                label:"FiveM",
                description:"Suporte FiveM",
                value:"fivem"
            },
            {
                label:"Loja",
                description:"Compras",
                value:"loja"
            },
            {
                label:"Pagamento",
                description:"PIX",
                value:"pagamento"
            },
            {
                label:"Outros",
                description:"Outros",
                value:"outros"
            }
        ]);

        const row = new ActionRowBuilder().addComponents(menu);

        message.channel.send({
            embeds:[embed],
            components:[row]
        });

    }

});

/* SELECT MENU */

client.on(Events.InteractionCreate,async(interaction)=>{

    if(interaction.isStringSelectMenu()){

        if(interaction.customId === "select_ticket"){

            const category = interaction.values[0];

            const channel = await interaction.guild.channels.create({

                name:`ticket-${interaction.user.username}`,

                type:ChannelType.GuildText,

                parent:config.category,

                permissionOverwrites:[
                    {
                        id:interaction.guild.id,
                        deny:[PermissionsBitField.Flags.ViewChannel]
                    },
                    {
                        id:interaction.user.id,
                        allow:[
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages
                        ]
                    },
                    {
                        id:config.staffRole,
                        allow:[
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages
                        ]
                    }
                ]

            });

            const embed = new EmbedBuilder()

            .setTitle("🎫 Ticket Aberto")

            .setDescription(`
Categoria: ${category}

Explique seu problema.
            `)

            .setColor(config.color);

            const buttons = new ActionRowBuilder()

            .addComponents(

                new ButtonBuilder()

                .setCustomId("claim")

                .setLabel("Claim")

                .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()

                .setCustomId("pix")

                .setLabel("PIX")

                .setStyle(ButtonStyle.Success),

                new ButtonBuilder()

                .setCustomId("close")

                .setLabel("Fechar")

                .setStyle(ButtonStyle.Danger)

            );

            channel.send({
                embeds:[embed],
                components:[buttons]
            });

            interaction.reply({
                content:`✅ Ticket criado ${channel}`,
                ephemeral:true
            });

        }

    }

    /* BUTTONS */

    if(interaction.isButton()){

        /* CLAIM */

        if(interaction.customId === "claim"){

            interaction.reply({
                content:`🔒 Ticket assumido por ${interaction.user}`,
            });

        }

        /* PIX */

        if(interaction.customId === "pix"){

            const embed = new EmbedBuilder()

            .setTitle("💳 PAGAMENTO PIX")

            .setDescription(`
Chave PIX:
\`${config.pixKey}\`
            `)

            .setColor(config.color);

            interaction.reply({
                embeds:[embed]
            });

        }

        /* CLOSE */

        if(interaction.customId === "close"){

            interaction.reply({
                content:"🔒 Fechando ticket..."
            });

            setTimeout(()=>{

                interaction.channel.delete();

            },3000);

        }

    }

});

client.login(process.env.TOKEN);