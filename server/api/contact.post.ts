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
    service: 'gmail',
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass
    }
  })

  // Format Email Content
  let emailHtml = `<h2>Nouvelle soumission depuis le site Geomatic Surveys</h2>`
  let subject = 'Nouveau Message de Contact'
  
  if (body.type === 'estimation') {
    const ref = body.reference || 'N/A'
    subject = `[Devis ${ref}] Nouvelle Demande d'Estimation - ${body.contact?.fullName || 'Client'}`
    emailHtml += `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #191c1d;">
        <h3 style="color: #006a65;">Référence Dossier : ${ref}</h3>
        <h3>Détails du Contact</h3>
        <ul>
          <li><strong>Nom :</strong> ${body.contact?.fullName || 'N/A'}</li>
          <li><strong>Entreprise / Statut :</strong> ${body.contact?.company || 'N/A'}</li>
          <li><strong>Email :</strong> ${body.contact?.email || 'N/A'}</li>
          <li><strong>Téléphone :</strong> ${body.contact?.phone || 'N/A'}</li>
        </ul>
        <h3>Détails de l'Estimation</h3>
        <ul>
          <li><strong>Type de Projet :</strong> ${body.estimation?.projectType || 'N/A'}</li>
          <li><strong>Adresse / Ville :</strong> ${body.estimation?.address || 'Non spécifiée'}</li>
          <li><strong>Coordonnées GPS :</strong> ${body.estimation?.gps || 'Non spécifié'}</li>
          <li><strong>Superficie :</strong> ${body.estimation?.areaValue ? body.estimation.areaValue + ' ' + body.estimation.areaUnit : 'Non spécifiée'}</li>
          <li><strong>Type de Terrain :</strong> ${body.estimation?.terrainType || 'Non spécifié'}</li>
          <li><strong>Délai / Urgence :</strong> ${body.estimation?.urgency || 'standard'}</li>
          <li><strong>Livrables :</strong> ${(body.estimation?.deliverables || []).join(', ')}</li>
        </ul>
        <h3>Notes Additionnelles</h3>
        <p style="background: #f3f4f5; padding: 10px; border-radius: 4px;">${body.contact?.notes || 'Aucune note'}</p>
      </div>
    `
  } else {
    subject = `[Contact Site] ${body.subject || 'Demande de renseignement'} - ${body.name || 'Client'}`
    emailHtml += `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #191c1d;">
        <h3>Message de Contact</h3>
        <ul>
          <li><strong>Nom :</strong> ${body.name || 'N/A'}</li>
          <li><strong>Entreprise :</strong> ${body.company || 'N/A'}</li>
          <li><strong>Email :</strong> ${body.email || 'N/A'}</li>
          <li><strong>Téléphone :</strong> ${body.phone || 'N/A'}</li>
          <li><strong>Sujet :</strong> ${body.subject || 'N/A'}</li>
        </ul>
        <h3>Contenu du Message :</h3>
        <p style="background: #f3f4f5; padding: 10px; border-radius: 4px;">${body.message || 'N/A'}</p>
      </div>
    `
  }

  const mailOptions = {
    from: `"Geomatic Surveys Web" <${config.smtpUser}>`,
    to: 'franckrodrigue98@gmail.com',
    subject,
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
