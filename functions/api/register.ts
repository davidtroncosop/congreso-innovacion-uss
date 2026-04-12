export interface Env {
  DB: D1Database;
  SENDGRID_API_KEY: string;
  FROM_EMAIL: string;
  GOOGLE_SHEETS_URL: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const data = await context.request.json() as any;
    const { name, email, institution, type, location } = data;

    // Validar datos básicos
    if (!name || !email) {
      return new Response(JSON.stringify({ error: "Faltan campos obligatorios" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Insertar en la base de datos D1
    const result = await context.env.DB.prepare(
      `INSERT INTO registrations (name, email, institution, type, location)
       VALUES (?, ?, ?, ?, ?)`
    ).bind(
      name,
      email,
      institution || '',
      type || '',
      location || ''
    ).run();

    if (!result.success) {
      throw new Error("Error ejecutando D1 query");
    }

    // Enviar a Google Sheets
    if (context.env.GOOGLE_SHEETS_URL) {
      try {
        await fetch(context.env.GOOGLE_SHEETS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, institution, type, location }),
          redirect: "follow"
        });
      } catch (e: any) {
        console.error("Google Sheets Error:", e.message);
      }
    }

    // Enviar correo de confirmación con QR (SendGrid)
    const fromEmail = context.env.FROM_EMAIL || "david.troncoso@uss.cl";
    if (context.env.SENDGRID_API_KEY && fromEmail) {
      try {
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(email)}`;

        const sgResponse = await fetch("https://api.sendgrid.com/v3/mail/send", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${context.env.SENDGRID_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            personalizations: [{
              to: [{ email: email }]
            }],
            from: {
              email: fromEmail,
              name: "Congreso Innovación USS"
            },
            subject: "Confirmación de Registro - Congreso Fronteras en Innovación 2026",
            content: [{
              type: "text/html",
              value: `
                <!DOCTYPE html>
                <html lang="es">
                <head>
                  <meta charset="utf-8">
                  <link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;700;800&display=swap" rel="stylesheet">
                  <style>
                    body { font-family: 'Public Sans', sans-serif; margin: 0; padding: 0; background-color: #f8f6f6; }
                  </style>
                </head>
                <body>
                  <div style="max-width: 600px; margin: 20px auto; overflow: hidden; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); background-color: #ffffff;">
                    <header style="background-color: #0A2463; padding: 24px 32px; border-bottom: 4px solid #C5A059; text-align: center;">
                      <img src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772040104/descarga_rwchuc.jpg" alt="USS Logo" style="height: 60px; display: inline-block;" />
                    </header>

                    <div style="position: relative; height: 180px; background-color: #0A2463; background-image: linear-gradient(0deg, rgba(10, 36, 99, 0.8) 0%, rgba(10, 36, 99, 0.2) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDjYMNA6n0D2EpKQiJiRCFsCpSohg3vrEt21M4K9eZQbDDnKMRcUqPrhlAY_R1ZyNccFyswvftB4BvdkpxCr5u52RN7GODgtamy--pPqBv8o9dmgAV60srTeecL9WLxntwyeFmPR4ErgMM6eBNeqezOZiGvXXv22_0OkX5_IgWjjl_r4qcPCBNPcyHwWUa-2c1sarpiVMcMb2xcgoe9AI69SW_DWJdcQ-URdaTiUJNtsoewjQ38-8lIi3lTuNu3irkO-FeR0yTp'); background-size: cover; background-position: center; display: flex; align-items: flex-end; padding: 0 32px 24px;">
                      <h2 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">¡Tu inscripción está confirmada!</h2>
                    </div>

                    <main style="padding: 40px 32px;">
                      <section style="margin-bottom: 32px;">
                        <h3 style="color: #0A2463; font-size: 20px; font-weight: 700; margin-bottom: 16px;">¡Bienvenido al futuro de la innovación!</h3>
                        <p style="color: #475569; font-size: 16px; line-height: 1.6; margin: 0;">
                          Hola <strong>${name}</strong>, nos emociona confirmar tu participación en el <strong>Congreso Fronteras en Innovación 2026</strong>. Prepárate para dos días de aprendizaje, intercambio de ideas y networking de alto nivel con referentes de la industria.
                        </p>
                      </section>

                      <section style="display: flex; gap: 16px; margin-bottom: 40px;">
                        <div style="flex: 1; padding: 16px; background-color: #f8f6f6; border-radius: 8px; display: flex; align-items: flex-start; gap: 12px;">
                          <div style="color: #00B4D8; font-weight: bold; font-size: 20px;">📅</div>
                          <div>
                            <p style="margin: 0; font-size: 11px; text-transform: uppercase; font-weight: 700; color: #64748b;">Fecha</p>
                            <p style="margin: 0; color: #0A2463; font-weight: 600;">22 - 23 de Octubre</p>
                          </div>
                        </div>
                        <div style="flex: 1; padding: 16px; background-color: #f8f6f6; border-radius: 8px; display: flex; align-items: flex-start; gap: 12px;">
                          <div style="color: #00B4D8; font-weight: bold; font-size: 20px;">📍</div>
                          <div>
                            <p style="margin: 0; font-size: 11px; text-transform: uppercase; font-weight: 700; color: #64748b;">Ubicación</p>
                            <p style="margin: 0; color: #0A2463; font-weight: 600;">Sede Bellavista, USS</p>
                          </div>
                        </div>
                      </section>

                      <section style="margin-bottom: 40px; padding: 24px; border: 2px dashed #e2e8f0; border-radius: 16px; text-align: center; background-color: #f8fafc;">
                        <div style="margin-bottom: 16px;">
                          <p style="color: #0A2463; font-weight: 700; font-size: 18px; margin: 0;">Tu Pase de Entrada</p>
                          <p style="color: #64748b; font-size: 14px; margin: 4px 0 0;">🎟️ Tipo: ${type}</p>
                        </div>
                        <div style="display: inline-block; background-color: #ffffff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; margin-bottom: 16px;">
                          <img src="${qrUrl}" alt="Check-in QR Code" style="width: 160px; height: 160px; display: block;">
                        </div>
                        <div style="color: #C5A059; font-weight: 600; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                          <span>Check-in Digital Rápido</span>
                        </div>
                      </section>

                      <div style="display: flex; flex-direction: column; gap: 16px;">
                        <a href="https://congreso-innovacion-uss.pages.dev/#actividades" style="display: block; padding: 16px; background-color: #0A2463; color: #ffffff; text-decoration: none; text-align: center; font-weight: 700; border-radius: 8px; box-shadow: 0 4px 6px rgba(10, 36, 99, 0.2);">
                          Ver Programa Completo
                        </a>
                      </div>
                    </main>

                    <footer style="background-color: #0A2463; padding: 32px; text-align: center; border-top: 4px solid #C5A059;">
                      <p style="color: #94a3b8; font-size: 12px; line-height: 1.6; margin: 0 auto; max-width: 300px;">
                        © 2026 Universidad San Sebastián - Dirección de Innovación y Emprendimiento. <br>
                        Sede Bellavista, Recoleta, Santiago.
                      </p>
                    </footer>
                  </div>
                </body>
                </html>
              `
            }]
          })
        });

        if (!sgResponse.ok) {
          const errorData = await sgResponse.text();
          console.error("SendGrid API Error:", errorData);
        }
      } catch (e: any) {
        console.error("SendGrid Fetch Error:", e.message);
      }
    }

    return new Response(JSON.stringify({ success: true, message: "Registro guardado y correo enviado exitosamente" }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error: any) {
    console.error("Error al procesar el registro:", error);
    return new Response(JSON.stringify({ error: "Error interno del servidor", details: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
