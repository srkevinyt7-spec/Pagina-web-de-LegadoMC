import { createOrUpdateDiscordAnnouncement } from "./db";
import { storagePut } from "./storage";

type DiscordAttachment = { filename: string; url: string; content_type?: string | null; size?: number };
type DiscordMessage = { id: string; content: string; timestamp: string; attachments: DiscordAttachment[] };
export type DiscordAnnouncementCandidate = { discordMessageId: string; title: string; excerpt: string; content: string; category: "actualizacion" | "evento" | "importante" | "comunidad"; publishedAt: Date; image?: DiscordAttachment };

const stripMentions = (value: string) => value.replace(/@everyone|@here|<@!?\d+>|<@&\d+>/g, "").trim();
const cleanDiscordText = (value: string) => stripMentions(value).replace(/[\*_~`]/g, "").replace(/\n{3,}/g, "\n\n").trim();
const cleanHeadline = (content: string) => {
  const first = cleanDiscordText(content).split("\n").find(line => line.trim().length > 3) ?? "Novedad de LegadoMC";
  return first.replace(/[*_~`>#]/g, "").replace(/\s+/g, " ").trim().slice(0, 180) || "Novedad de LegadoMC";
};
const withoutHeadline = (content: string, title: string) => {
  const lines = cleanDiscordText(content).split("\n");
  const firstMeaningful = lines.findIndex(line => line.trim().length > 0);
  if (firstMeaningful >= 0 && cleanHeadline(lines[firstMeaningful]) === title) lines.splice(firstMeaningful, 1);
  return lines.join("\n").replace(/^\s+/, "").trim() || cleanDiscordText(content);
};
const cleanExcerpt = (content: string) => content.replace(/[>#]/g, "").replace(/\s+/g, " ").trim().slice(0, 260) || "Nueva publicación desde el canal oficial de Discord.";
const categoryFor = (title: string) => /evento|pvp|arena|torneo|sorteo/i.test(title) ? "evento" : /importante|alerta|aviso/i.test(title) ? "importante" : "actualizacion";

export function buildDiscordAnnouncementCandidates(messages: DiscordMessage[]): DiscordAnnouncementCandidate[] {
  const ordered = [...messages].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  const candidates: DiscordAnnouncementCandidate[] = [];
  let latest: DiscordAnnouncementCandidate | undefined;
  for (const message of ordered) {
    const content = cleanDiscordText(message.content ?? "");
    if (content) {
      const title = cleanHeadline(content);
      const body = withoutHeadline(content, title);
      latest = { discordMessageId: message.id, title, excerpt: cleanExcerpt(body), content: body, category: categoryFor(title), publishedAt: new Date(message.timestamp) };
      candidates.push(latest);
      continue;
    }
    const image = message.attachments?.find(attachment => (attachment.content_type ?? "").startsWith("image/") && (attachment.size ?? 0) <= 5 * 1024 * 1024);
    if (latest && image && new Date(message.timestamp).getTime() - latest.publishedAt.getTime() <= 2 * 60_000) latest.image = image;
  }
  return candidates;
}

async function downloadDiscordImage(attachment: DiscordAttachment, messageId: string) {
  const response = await fetch(attachment.url);
  if (!response.ok) throw new Error("No se pudo descargar una imagen adjunta de Discord.");
  const contentType = response.headers.get("content-type") ?? attachment.content_type ?? "";
  if (!contentType.startsWith("image/")) throw new Error("El adjunto de Discord no es una imagen válida.");
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length || bytes.length > 5 * 1024 * 1024) throw new Error("La imagen de Discord supera el límite de 5 MB.");
  const safeName = attachment.filename.replace(/[^a-zA-Z0-9._-]/g, "-");
  return storagePut(`announcements/discord/${messageId}/${safeName}`, bytes, contentType);
}

export async function importDiscordAnnouncements() {
  const token = process.env.DISCORD_BOT_TOKEN;
  const channelId = process.env.DISCORD_ANNOUNCEMENTS_CHANNEL_ID;
  if (!token || !channelId) throw new Error("Falta configurar la conexión privada de Discord.");
  const response = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages?limit=100`, { headers: { Authorization: `Bot ${token}` } });
  if (!response.ok) throw new Error("No se pudo leer el canal de anuncios de Discord.");
  const candidates = buildDiscordAnnouncementCandidates(await response.json() as DiscordMessage[]);
  let imported = 0;
  let updated = 0;
  let skipped = 0;
  for (const candidate of candidates) {
    let imageUrl: string | null = null;
    try { if (candidate.image) imageUrl = (await downloadDiscordImage(candidate.image, candidate.discordMessageId)).url; }
    catch { /* An imported text announcement remains valid if an old Discord attachment is unavailable. */ }
    const result = await createOrUpdateDiscordAnnouncement({ ...candidate, imageUrl, imageSpoiler: false });
    if (result === "created") imported += 1;
    else if (result === "updated") updated += 1;
    else skipped += 1;
  }
  return { found: candidates.length, imported, updated, skipped };
}
