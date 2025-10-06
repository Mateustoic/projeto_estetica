const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

// Configuração do transporter de e-mail (substitua com suas credenciais)
const transporter = nodemailer.createTransporter({
    service: 'gmail', // ou outro serviço de e-mail
    auth: {
        user: process.env.EMAIL_USER, // seu e-mail
        pass: process.env.EMAIL_PASS  // sua senha de app
    }
});

// Rota para receber mensagens do formulário de contato
router.post('/contato', async (req, res) => {
    try {
        const { nome, email, telefone, procedimento, mensagem } = req.body;

        // Configurar o e-mail
        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER, // e-mail da clínica
            subject: `Nova mensagem de contato - ${nome}`,
            html: `
                <h2>Nova mensagem do site Thais Sandy</h2>
                <p><strong>Nome:</strong> ${nome}</p>
                <p><strong>E-mail:</strong> ${email}</p>
                <p><strong>Telefone:</strong> ${telefone}</p>
                <p><strong>Procedimento de interesse:</strong> ${procedimento || 'Não especificado'}</p>
                <p><strong>Mensagem:</strong> ${mensagem || 'Não informada'}</p>
            `
        };

        // Enviar e-mail
        await transporter.sendMail(mailOptions);

        // Enviar e-mail de confirmação para o cliente
        const confirmacaoMailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Confirmação de recebimento - Thais Sandy Estética',
            html: `
                <h2>Olá ${nome}!</h2>
                <p>Recebemos sua mensagem e em breve entraremos em contato.</p>
                <p>Agradecemos seu interesse em nossos serviços.</p>
                <br>
                <p><strong>Thais Sandy Estética</strong></p>
                <p>Telefone: (11) 99999-9999</p>
                <p>E-mail: contato@thaissandy.com</p>
            `
        };

        await transporter.sendMail(confirmacaoMailOptions);

        res.status(200).json({ 
            success: true, 
            message: 'Mensagem enviada com sucesso!' 
        });
    } catch (error) {
        console.error('Erro ao enviar e-mail:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erro ao enviar mensagem. Tente novamente.' 
        });
    }
});

// Rota para obter informações sobre procedimentos
router.get('/procedimentos', (req, res) => {
    const procedimentos = [
        {
            id: 1,
            nome: 'Limpeza de Pele',
            descricao: 'Profunda e revitalizante, remove impurezas, cravos e miliuns.',
            duracao: '60min',
            preco: 'A partir de R$ 120,00'
        },
        {
            id: 2,
            nome: 'Peeling Químico',
            descricao: 'Renovação celular para tratamento de manchas, acne e rejuvenescimento.',
            duracao: '45min',
            preco: 'A partir de R$ 180,00'
        },
        {
            id: 3,
            nome: 'Microagulhamento',
            descricao: 'Estimula a produção de colágeno, trata estrias e cicatrizes de acne.',
            duracao: '90min',
            preco: 'A partir de R$ 250,00'
        },
        {
            id: 4,
            nome: 'Massagem Relaxante',
            descricao: 'Técnicas manuais para alívio do estresse e promoção do bem-estar.',
            duracao: '50min',
            preco: 'A partir de R$ 100,00'
        },
        {
            id: 5,
            nome: 'Ventosa',
            descricao: 'Terapia com ventosas para drenagem linfática e redução de celulite.',
            duracao: '40min',
            preco: 'A partir de R$ 80,00'
        },
        {
            id: 6,
            nome: 'Tratamento para Estrias',
            descricao: 'Protocolo específico para reduzir e melhorar o aspecto de estrias.',
            duracao: '60min',
            preco: 'A partir de R$ 150,00'
        }
    ];

    res.json(procedimentos);
});

module.exports = router;