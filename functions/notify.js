// Netlify Function to forward RSVP via SendGrid API
// Requires environment variables: SENDGRID_API_KEY, SENDER_EMAIL, RECIPIENT_EMAIL

exports.handler = async function(event, context) {
  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const apiKey = process.env.SENDGRID_API_KEY;
    const sender = process.env.SENDER_EMAIL;
    const recipient = process.env.RECIPIENT_EMAIL;

    if(!apiKey || !sender || !recipient) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Missing email configuration' }) };
    }

    const textLines = [];
    for(const [k,v] of Object.entries(body)){
      textLines.push(`${k}: ${v}`);
    }
    const message = textLines.join('\n');

    const payload = {
      personalizations: [{ to: [{ email: recipient }] }],
      from: { email: sender },
      subject: 'Nuevo RSVP — Festival de Amor',
      content: [{ type: 'text/plain', value: message }]
    };

    const resp = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if(!resp.ok){
      const text = await resp.text();
      return { statusCode: 502, body: JSON.stringify({ error: 'SendGrid error', detail: text }) };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  }catch(err){
    return { statusCode: 500, body: JSON.stringify({ error: String(err) }) };
  }
}
