import "server-only";
import { coupleNames, formatLongDate, formatTime } from "@/lib/format";
import type { EventSettings } from "@/lib/validation/event";

export type RenderedEmail = { subject: string; html: string; text: string };

const FONT = "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Layout = { preheader: string; siteUrl: string; settings: EventSettings; body: string };

/**
 * Gabarit d'email haute joaillerie — Résilient au Dark Mode (Gmail iOS/Android, Outlook, Apple Mail).
 * Utilise des tables imbriquées, des styles inline stricts et une palette royale Nuit & Or.
 */
function layout({ preheader, siteUrl, settings, body }: Layout): string {
  const names = escapeHtml(coupleNames(settings));
  return `<!doctype html>
<html lang="fr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${names}</title>
<style>
  @font-face {
    font-family: 'Poppins';
    font-weight: 300;
    src: url('${siteUrl}/fonts/Poppins-Light.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Poppins';
    font-weight: 400;
    src: url('${siteUrl}/fonts/Poppins-Regular.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Poppins';
    font-weight: 500;
    src: url('${siteUrl}/fonts/Poppins-Medium.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Poppins';
    font-weight: 600;
    src: url('${siteUrl}/fonts/Poppins-SemiBold.woff2') format('woff2');
  }
  body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
  img { -ms-interpolation-mode: bicubic; }
  @media only screen and (max-width: 600px) {
    .container-card { width: 100% !important; border-radius: 0 !important; }
    .content-padding { padding: 36px 20px !important; }
    .couple-title { font-size: 30px !important; line-height: 38px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#0E1528;font-family:${FONT};color:#F6F1E7;-webkit-font-smoothing:antialiased;">
  <!-- Preheader invisible anti-aperçu indésirable -->
  <div style="display:none;font-size:1px;color:#0E1528;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
    ${escapeHtml(preheader)} &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0E1528;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:32px 12px 48px;">
        <!-- Carte Principale Haute Joaillerie -->
        <table role="presentation" class="container-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#121B33;border:1px solid #D4BC8E;border-radius:6px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,0.5);">
          
          <!-- Médaillon Monogramme E·H en pur HTML/CSS (indestructible, zéro image cassée) -->
          <tr>
            <td align="center" style="padding:44px 32px 0;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="width:68px;height:68px;border:1.5px solid #D4BC8E;border-radius:50%;background-color:#18233C;text-align:center;vertical-align:middle;">
                    <span style="font-family:${FONT};font-size:22px;font-weight:300;letter-spacing:4px;color:#F6F1E7;display:block;margin-left:4px;">E·H</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contenu dynamique du message -->
          <tr>
            <td class="content-padding" style="padding:28px 44px 44px;font-family:${FONT};color:#F6F1E7;">
              ${body}
            </td>
          </tr>

        </table>

        <!-- Pied de page officiel du courriel -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin-top:24px;">
          <tr>
            <td align="center" style="font-family:${FONT};font-size:12px;line-height:20px;color:#8E8980;text-align:center;">
              <p style="margin:0 0 6px;letter-spacing:1px;text-transform:uppercase;color:#D4BC8E;">
                ${names} · ${escapeHtml(formatLongDate(settings.date))}
              </p>
              <p style="margin:0;">
                <a href="${siteUrl}" style="color:#D4BC8E;text-decoration:none;font-weight:500;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>
                &nbsp;·&nbsp;
                <a href="${siteUrl}/confidentialite" style="color:#8E8980;text-decoration:underline;">Confidentialité</a>
              </p>
              <p style="margin:8px 0 0;font-size:11px;color:#6B665E;">
                Ce message officiel vous a été adressé dans le cadre du mariage d'Élisabeth &amp; Habib.
              </p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
}

function overline(text: string): string {
  return `<p style="margin:0 0 10px;font-size:11px;letter-spacing:4px;text-transform:uppercase;font-weight:500;color:#D4BC8E;text-align:center;">${escapeHtml(text)}</p>`;
}

function goldDivider(): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:12px auto 24px;">
    <tr>
      <td style="width:36px;height:1px;background-color:#D4BC8E;opacity:0.6;"></td>
      <td style="padding:0 8px;font-size:10px;color:#D4BC8E;">◆</td>
      <td style="width:36px;height:1px;background-color:#D4BC8E;opacity:0.6;"></td>
    </tr>
  </table>`;
}

function primaryButton(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:24px auto 8px;">
    <tr>
      <td align="center" style="border-radius:4px;background-color:#D4BC8E;">
        <a href="${href}" target="_blank" style="display:inline-block;padding:16px 36px;font-family:${FONT};font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#121B33 !important;text-decoration:none;border-radius:4px;">
          ${escapeHtml(label)}
        </a>
      </td>
    </tr>
  </table>`;
}

function eventBlock(s: EventSettings): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0;background-color:#18233C;border:1px solid rgba(212,188,142,0.45);border-radius:4px;">
    <tr>
      <td style="padding:24px 20px;text-align:center;font-family:${FONT};color:#F6F1E7;">
        <p style="margin:0;font-size:12px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:#D4BC8E;">Date &amp; Heure de la Cérémonie</p>
        <p style="margin:8px 0 0;font-size:20px;font-weight:300;letter-spacing:0.5px;color:#FFFFFF;">${escapeHtml(capitalize(formatLongDate(s.date)))}</p>
        <p style="margin:4px 0 16px;font-size:15px;font-weight:600;color:#D4BC8E;letter-spacing:1px;">À ${escapeHtml(formatTime(s.time))} PRÉCISES</p>
        <div style="height:1px;width:60px;background-color:rgba(212,188,142,0.35);margin:0 auto 16px;"></div>
        <p style="margin:0;font-size:15px;font-weight:600;color:#FFFFFF;line-height:22px;">${escapeHtml(s.venueName)}</p>
        <p style="margin:6px 0 0;font-size:13px;font-weight:300;line-height:20px;color:#E6DDCB;">
          ${escapeHtml(s.venueDirections)}<br>
          <span style="display:inline-block;margin-top:4px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:#D4BC8E;">${escapeHtml(s.venueCity)}</span>
        </p>
      </td>
    </tr>
  </table>`;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function greeting(name: string | null | undefined): string {
  return name ? `Bonjour <strong style="color:#FFFFFF;">${escapeHtml(name)}</strong>,` : "Bonjour,";
}

export function invitationEmail(args: {
  settings: EventSettings;
  siteUrl: string;
  rsvpUrl: string;
  name?: string | null;
}): RenderedEmail {
  const { settings: s, siteUrl, rsvpUrl, name } = args;
  const names = coupleNames(s);
  const body = `
${overline(s.ceremonyTitle)}
<h1 class="couple-title" style="margin:0;text-align:center;font-size:36px;line-height:44px;font-weight:300;letter-spacing:2px;color:#FFFFFF;">${escapeHtml(names)}</h1>
${goldDivider()}
<p style="margin:20px 0 0;font-size:15px;line-height:26px;color:#E6DDCB;">${greeting(name)}</p>
<p style="margin:12px 0 0;font-size:15px;line-height:26px;color:#E6DDCB;">
  Les familles <strong style="color:#FFFFFF;">${escapeHtml(s.groomLastName.toUpperCase())}</strong> et <strong style="color:#FFFFFF;">${escapeHtml(s.brideLastName.toUpperCase())}</strong> ${escapeHtml(s.invitationLine)}.
</p>
<p style="margin:12px 0 0;font-size:14px;line-height:24px;color:#D4BC8E;">
  Vous trouverez votre <strong style="color:#FFFFFF;">affiche d'invitation officielle</strong> de haute qualité jointe au présent courriel (document PDF).
</p>
${eventBlock(s)}
<p style="margin:0 0 4px;font-size:15px;line-height:24px;text-align:center;color:#E6DDCB;">
  Pour nous indiquer si vous serez présent·e, veuillez utiliser votre lien personnel :
</p>
${primaryButton(rsvpUrl, "Confirmer ma présence (RSVP)")}
<p style="margin:16px 0 0;font-size:12px;line-height:19px;color:#8E8980;text-align:center;">
  Ce lien vous est personnellement réservé pour confirmer ou modifier votre présence et celle de vos accompagnants.
</p>
<div style="height:1px;width:100%;background-color:rgba(212,188,142,0.25);margin:28px 0;"></div>
<p style="margin:0;font-size:14px;line-height:24px;text-align:center;font-style:italic;font-weight:300;color:#D4BC8E;">
  « ${escapeHtml(s.welcomeMessage)} »<br>
  <span style="font-weight:400;color:#FFFFFF;margin-top:6px;display:inline-block;">${escapeHtml(s.blessing)}</span>
</p>
<p style="margin:24px 0 0;font-size:13px;text-align:center;">
  <a href="${siteUrl}" style="color:#D4BC8E;text-decoration:none;font-weight:500;border-bottom:1px solid #D4BC8E;padding-bottom:1px;">Découvrir la plateforme officielle du mariage →</a>
</p>`;

  const text = [
    `INVITATION OFFICIELLE — ${s.ceremonyTitle.toUpperCase()}`,
    names,
    "",
    name ? `Bonjour ${name},` : "Bonjour,",
    "",
    `Les familles ${s.groomLastName.toUpperCase()} et ${s.brideLastName.toUpperCase()} ${s.invitationLine}.`,
    "Votre invitation officielle haute fidélité est jointe à ce message (PDF).",
    "",
    `Cérémonie : ${capitalize(formatLongDate(s.date))} à ${formatTime(s.time)} précises`,
    s.venueName,
    s.venueDirections,
    s.venueCity,
    "",
    "Confirmer votre présence (lien personnel, ne pas transférer) :",
    rsvpUrl,
    "",
    s.welcomeMessage,
    s.blessing,
    "",
    `Plateforme du mariage : ${siteUrl}`,
  ].join("\n");

  return {
    subject: `Invitation Officielle — ${s.ceremonyTitle} d'${names}`,
    html: layout({ preheader: `${capitalize(formatLongDate(s.date))} · ${s.venueName} — Invitation officielle d'${names}`, siteUrl, settings: s, body }),
    text,
  };
}

export function rsvpConfirmationEmail(args: {
  settings: EventSettings;
  siteUrl: string;
  rsvpUrl: string;
  status: "attending" | "declined";
  companions: number;
  name?: string | null;
}): RenderedEmail {
  const { settings: s, siteUrl, rsvpUrl, status, companions, name } = args;
  const names = coupleNames(s);
  const attending = status === "attending";
  const total = 1 + companions;
  const summary = attending
    ? `Votre présence est confirmée avec joie${companions > 0 ? ` pour ${total} personnes (vous et ${companions} accompagnant${companions > 1 ? "s" : ""})` : ""}.`
    : "Nous avons bien noté que vous ne pourrez malheureusement pas être des nôtres. Nous vous remercions sincèrement d'avoir pris le temps de nous répondre.";
  const body = `
${overline(attending ? "Confirmation de présence" : "Réponse enregistrée")}
<h1 class="couple-title" style="margin:0;text-align:center;font-size:32px;line-height:40px;font-weight:300;letter-spacing:2px;color:#FFFFFF;">${escapeHtml(names)}</h1>
${goldDivider()}
<p style="margin:20px 0 0;font-size:15px;line-height:26px;color:#E6DDCB;">${greeting(name)}</p>
<p style="margin:12px 0 0;font-size:15px;line-height:26px;color:#FFFFFF;font-weight:500;">${escapeHtml(summary)}</p>
${attending ? eventBlock(s) : ""}
<p style="margin:${attending ? "0" : "24px"} 0 4px;font-size:14px;line-height:24px;text-align:center;color:#E6DDCB;">
  Vous pouvez modifier votre réponse ou vos accompagnants à tout moment :
</p>
${primaryButton(rsvpUrl, "Accéder à mon espace invité")}
<div style="height:1px;width:100%;background-color:rgba(212,188,142,0.25);margin:28px 0;"></div>
<p style="margin:0;font-size:14px;line-height:24px;text-align:center;font-style:italic;font-weight:300;color:#D4BC8E;">
  « ${escapeHtml(s.blessing)} »
</p>`;

  const text = [
    attending ? "PRÉSENCE CONFIRMÉE" : "RÉPONSE ENREGISTRÉE",
    names,
    "",
    name ? `Bonjour ${name},` : "Bonjour,",
    "",
    summary,
    ...(attending ? ["", `${capitalize(formatLongDate(s.date))} à ${formatTime(s.time)} précises`, s.venueName, s.venueDirections, s.venueCity] : []),
    "",
    "Modifier ma réponse :",
    rsvpUrl,
    "",
    s.blessing,
    "",
    siteUrl,
  ].join("\n");

  return {
    subject: attending ? `Présence confirmée — ${names}` : `Réponse enregistrée — ${names}`,
    html: layout({ preheader: summary, siteUrl, settings: s, body }),
    text,
  };
}

export function adminNoticeEmail(args: {
  settings: EventSettings;
  siteUrl: string;
  guestEmail: string;
  status: "attending" | "declined";
  companions: number;
}): RenderedEmail {
  const { settings: s, siteUrl, guestEmail, status, companions } = args;
  const line =
    status === "attending"
      ? `${guestEmail} a confirmé sa présence (${1 + companions} personne${companions > 0 ? "s" : ""}).`
      : `${guestEmail} a indiqué ne pas pouvoir être présent·e.`;
  const body = `${overline("Notification administrateur")}
<h1 class="couple-title" style="margin:0 0 16px;text-align:center;font-size:24px;font-weight:300;color:#FFFFFF;">Nouvelle mise à jour RSVP</h1>
<p style="margin:0;font-size:15px;line-height:26px;color:#E6DDCB;">${escapeHtml(line)}</p>
${primaryButton(`${siteUrl}/admin/invites`, "Ouvrir l'annuaire des invités")}`;
  return {
    subject: `[Mariage] ${status === "attending" ? "Nouvelle présence" : "Nouvelle absence"} — ${guestEmail}`,
    html: layout({ preheader: line, siteUrl, settings: s, body }),
    text: `${line}\n\n${siteUrl}/admin/invites`,
  };
}
