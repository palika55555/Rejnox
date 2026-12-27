// REJNOX (rejnox.sk) — statický web + odosielanie dopytového formulára
// priamo cez Cloudflare Email Sending (send_email binding EMAIL).
// Formulár POSTuje na /api/dopyt; e-mail ide zo support@rejnox.sk
// na overenú destination adresu (binding je na ňu obmedzený vo wrangler.jsonc).

const FIELDS = [
  "Meno",
  "Firma / živnosť",
  "Kontakt",
  "Mesto / obec",
  "Typ firmy",
  "Súčasný web",
  "Zvolený balík",
  "Pilotná cena",
  "Dopytový asistent",
  "Vernostná karta",
  "Odhad z kalkulačky",
  "Správa",
  "Zhrnutie dopytu",
];

function redirect(path) {
  return new Response(null, {
    status: 303,
    headers: { Location: "https://rejnox.sk" + path },
  });
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/dopyt") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return redirect("/?chyba=1#kontakt");
    }

    let form;
    try {
      form = await request.formData();
    } catch (e) {
      return redirect("/?chyba=1#kontakt");
    }

    // Honeypot: vyplnené = bot. Ticho predstieraj úspech, nič neposielaj.
    if ((form.get("_honey") || "").toString().trim() !== "") {
      return redirect("/?odoslane=1#kontakt");
    }

    const values = {};
    for (const name of FIELDS) {
      values[name] = (form.get(name) || "").toString().trim().slice(0, 4000);
    }

    // Povinné polia (rovnaké ako validácia na webe).
    if (!values["Meno"] || !values["Kontakt"]) {
      return redirect("/?chyba=1#kontakt");
    }

    const lines = FIELDS.filter((n) => values[n]).map(
      (n) => n + ": " + values[n]
    );
    const text =
      "Nový dopyt z formulára na rejnox.sk\n\n" + lines.join("\n") + "\n";
    const html =
      "<h2>Nový dopyt z rejnox.sk</h2><table cellpadding=\"6\" cellspacing=\"0\" border=\"1\" style=\"border-collapse:collapse\">" +
      FIELDS.filter((n) => values[n])
        .map(
          (n) =>
            "<tr><td><strong>" +
            escapeHtml(n) +
            "</strong></td><td>" +
            escapeHtml(values[n]).replace(/\n/g, "<br>") +
            "</td></tr>"
        )
        .join("") +
      "</table>";

    const emailMatch = values["Kontakt"].match(
      /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/
    );

    try {
      await env.EMAIL.send({
        from: { email: "support@rejnox.sk", name: "REJNOX web" },
        to: "rejnoxx@gmail.com",
        replyTo: emailMatch ? emailMatch[0] : undefined,
        subject: "Nový dopyt z rejnox.sk",
        text,
        html,
      });
    } catch (e) {
      // Kód chyby (napr. E_SENDER_DOMAIN_NOT_AVAILABLE) necháme v logoch
      // Workera pre diagnostiku; návštevník vidí zrozumiteľnú hlášku.
      console.error("EMAIL send failed:", e && e.code, e && e.message);
      return redirect("/?chyba=1#kontakt");
    }

    return redirect("/?odoslane=1#kontakt");
  },
};
