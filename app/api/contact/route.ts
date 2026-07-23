import { NextResponse } from "next/server";
import { Resend } from "resend";

/** Campos aceitos do formulário de contato. */
interface ContactPayload {
  nome?: string;
  email?: string;
  whats?: string;
  service?: string;
  objetivo?: string;
  prazo?: string;
  extra?: string;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  // Remetente: use um domínio verificado no Resend em produção;
  // no modo de teste, o Resend só entrega para o e-mail da sua conta.
  const from =
    process.env.CONTACT_FROM_EMAIL || "Formulário <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return NextResponse.json(
      { error: "Envio de e-mail ainda não configurado no servidor." },
      { status: 500 }
    );
  }

  let data: ContactPayload;
  try {
    data = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const nome = data.nome?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  if (!nome || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Nome e e-mail válidos são obrigatórios." },
      { status: 400 }
    );
  }

  const rows: [string, string][] = [
    ["Serviço", data.service || "—"],
    ["Objetivo", data.objetivo || "—"],
    ["Prazo", data.prazo || "—"],
    ["Observações", data.extra || "—"],
    ["Nome", nome],
    ["E-mail", email],
    ["WhatsApp", data.whats || "—"],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto">
      <h2 style="margin:0 0 4px">Novo contato pelo site</h2>
      <p style="margin:0 0 20px;color:#6b7280">Formulário "Conte sobre seu projeto"</p>
      <table style="width:100%;border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #eee;color:#6b7280;width:120px;vertical-align:top">${esc(k)}</td>
            <td style="padding:10px 0;border-bottom:1px solid #eee;color:#111827">${esc(v)}</td>
          </tr>`
          )
          .join("")}
      </table>
    </div>`;

  const isDev = process.env.NODE_ENV === "development";

  try {
    const resend = new Resend(apiKey);
    const { data: sent, error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Novo contato — ${nome}${data.service ? ` · ${data.service}` : ""}`,
      html,
      text,
    });
    if (error) {
      // Resend error tem name/message não-enumeráveis; logamos os campos.
      const detail = `${error.name ?? "error"}: ${error.message ?? ""}`;
      console.error("Resend error →", detail);
      return NextResponse.json(
        {
          error: "Não foi possível enviar agora.",
          ...(isDev ? { detail } : {}),
        },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, ...(isDev ? { id: sent?.id } : {}) });
  } catch (e) {
    const detail = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.error("Contact route error →", detail);
    return NextResponse.json(
      {
        error: "Não foi possível enviar agora.",
        ...(isDev ? { detail } : {}),
      },
      { status: 502 }
    );
  }
}
