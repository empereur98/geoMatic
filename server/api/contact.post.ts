import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  // Validate the presence of credentials
  if (!config.smtpUser || !config.smtpPass) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Configuration SMTP manquante.'
    })
  }

  // Set up Nodemailer transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail', // Assuming Gmail as agreed, can be adjusted
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass
    }
  })

  // Format Email Content
  let emailHtml = `<h2>Nouvelle soumission depuis le site Geomatic Surveys</h2>`
  
  if (body.type === 'estimation') {
    emailHtml += `
      <h3>Détails du Contact</h3>
      <ul>
        <li><strong>Nom :</strong> ${body.contact.fullName}</li>
        <li><strong>Entreprise :</strong> ${body.contact.company}</li>
        <li><strong>Email :</strong> ${body.contact.email}</li>
        <li><strong>Téléphone :</strong> ${body.contact.phone}</li>
      </ul>
      <h3>Détails de l'Estimation</h3>
      <ul>
        <li><strong>Type de Projet :</strong> ${body.estimation.projectType}</li>
        <li><strong>Adresse :</strong> ${body.estimation.address || 'Non spécifiée'}</li>
        <li><strong>GPS :</strong> ${body.estimation.gps || 'Non spécifié'}</li>
        <li><strong>Superficie :</strong> ${body.estimation.areaValue ? body.estimation.areaValue + ' ' + body.estimation.areaUnit : 'Non spécifiée'}</li>
        <li><strong>Type de Terrain :</strong> ${body.estimation.terrainType || 'Non spécifié'}</li>
        <li><strong>Urgence :</strong> ${body.estimation.urgency}</li>
        <li><strong>Livrables :</strong> ${body.estimation.deliverables.join(', ')}</li>
      </ul>
      <h3>Notes Additionnelles</h3>
      <p>${body.contact.notes || 'Aucune note'}</p>
    `
  } else {
    // Standard contact form (if used elsewhere)
    emailHtml += `
      <ul>
        <li><strong>Nom :</strong> ${body.name}</li>
        <li><strong>Email :</strong> ${body.email}</li>
        <li><strong>Sujet :</strong> ${body.subject || 'N/A'}</li>
      </ul>
      <h3>Message :</h3>
      <p>${body.message}</p>
    `
  }

  const mailOptions = {
    from: `"Geomatic Surveys Bot" <${config.smtpUser}>`,
    to: 'franckrodrigue98@gmail.com',
    subject: body.type === 'estimation' ? 'Nouvelle Demande d\'Estimation' : 'Nouveau Message de Contact',
    html: emailHtml
  }

  try {
    await transporter.sendMail(mailOptions)
    return { success: true, message: 'Email envoyé avec succès.' }
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Erreur lors de l\'envoi de l\'email.'
    })
  }
})
