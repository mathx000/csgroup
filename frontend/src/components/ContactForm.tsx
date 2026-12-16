"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CONTACT_ATTACHMENT_TYPES,
  MAX_CONTACT_ATTACHMENT_BYTES,
  MAX_CONTACT_ATTACHMENTS,
} from "@/lib/contact-attachments";

type Area = "construcao" | "visualizacao";
type Status = "idle" | "sending" | "success" | "error";

const serviceOptions: { title: string; area: Area }[] = [
  { title: "Promoção imobiliária", area: "construcao" },
  { title: "Promotor imobiliário", area: "construcao" },
  { title: "Aluguer de maquinaria e equipamentos", area: "construcao" },
];

const inputCls = "mt-1 w-full border border-bruma bg-white/60 px-3 py-2.5 text-carvao";

function Field({ id, label, optional, required, error, children }: { id: string; label: string; optional?: boolean; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-carvao">
        {label} {required && <span className="text-mineral">(obrigatório)</span>} {optional && <span className="text-mineral">(opcional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-erro`} className="mt-1 text-sm text-red-800">{error}</p>}
    </div>
  );
}

export function ContactForm({ initialArea = "construcao", lockArea = false }: { initialArea?: Area; lockArea?: boolean }) {
  const [area, setArea] = useState<Area>(initialArea);
  const [service, setService] = useState(serviceOptions.find((option) => option.area === initialArea)?.title ?? "");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<{ file: File; url: string }[]>([]);
  const [uploadError, setUploadError] = useState("");
  const openedAt = useRef(Date.now());

  useEffect(() => {
    const previews = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setFilePreviews(previews);
    return () => previews.forEach(({ url }) => URL.revokeObjectURL(url));
  }, [files]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.delete("attachments");
    files.forEach((file) => fd.append("attachments", file));
    fd.set("area", area);
    fd.set("openedAt", String(openedAt.current));

    setStatus("sending"); setErrors({}); setMessage("");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      const json = (await res.json()) as { ok: boolean; message?: string; errors?: Record<string, string[]> };
      if (res.ok && json.ok) {
        setStatus("success");
        setFiles([]);
        form.reset();
        return;
      }
      if (json.errors) setErrors(Object.fromEntries(Object.entries(json.errors).map(([k, v]) => [k, v[0]])));
      setMessage(json.message ?? "Não foi possível enviar o pedido.");
      setStatus("error");
    } catch {
      setMessage("Sem ligação ao servidor. Verifique a sua ligação e tente novamente.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-carvao p-8">
        <p className="font-display text-3xl text-carvao">Pedido recebido.</p>
        <p className="mt-3 text-mineral">Obrigado. Vamos analisar a sua mensagem e responder para o e-mail indicado.</p>
        <button type="button" className="mt-6 text-sm underline underline-offset-4" onClick={() => setStatus("idle")}>Enviar outro pedido</button>
      </div>
    );
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-erro` : undefined });

  function addFiles(selectedFiles: FileList | null) {
    if (!selectedFiles?.length) return;
    const nextFiles = [...files, ...Array.from(selectedFiles)];
    if (nextFiles.length > MAX_CONTACT_ATTACHMENTS) {
      setUploadError(`Pode anexar até ${MAX_CONTACT_ATTACHMENTS} ficheiros.`);
      return;
    }
    if (nextFiles.some((file) => {
      const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
      const expectedType = CONTACT_ATTACHMENT_TYPES[extension];
      return !expectedType || (file.type && file.type !== expectedType && file.type !== "application/octet-stream");
    })) {
      setUploadError("Formato não suportado. Anexe PDF, imagens JPG/PNG/WebP ou documentos DOC/DOCX/XLS/XLSX.");
      return;
    }
    if (nextFiles.reduce((total, file) => total + file.size, 0) > MAX_CONTACT_ATTACHMENT_BYTES) {
      setUploadError("O tamanho total dos anexos não pode ultrapassar 8 MB.");
      return;
    }
    setFiles(nextFiles);
    setUploadError("");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {!lockArea && (
        <fieldset>
          <legend className="text-sm text-carvao">Que serviço pretende?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {serviceOptions.map((option) => (
              <label key={option.title} className="cursor-pointer border border-bruma px-4 py-3 text-center text-sm has-[:checked]:border-carvao has-[:checked]:bg-carvao has-[:checked]:text-osso has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-areia-escura">
                <input
                  type="radio"
                  name="service"
                  value={option.title}
                  className="sr-only"
                  checked={service === option.title}
                  onChange={(event) => {
                    setService(event.currentTarget.value);
                    setArea(option.area);
                  }}
                />
                {option.title}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Nome" required error={err("name")}><input id="name" name="name" autoComplete="name" required className={inputCls} {...aria("name")} /></Field>
        <Field id="email" label="E-mail" required error={err("email")}><input id="email" name="email" type="email" autoComplete="email" required className={inputCls} {...aria("email")} /></Field>
        <Field id="phone" label="Telefone" required error={err("phone")}><input id="phone" name="phone" type="tel" autoComplete="tel" required className={inputCls} {...aria("phone")} /></Field>
        {area === "construcao" ? (
          <>
            <Field id="location" label="Localização da obra" optional><input id="location" name="location" className={inputCls} /></Field>
            <Field id="workType" label="Tipo de obra" optional><input id="workType" name="workType" placeholder="Ex.: moradia nova, remodelação" className={inputCls} /></Field>
            <Field id="timeframe" label="Prazo indicativo" optional><input id="timeframe" name="timeframe" className={inputCls} /></Field>
            <Field id="budget" label="Orçamento indicativo" optional><input id="budget" name="budget" className={inputCls} /></Field>
          </>
        ) : (
          <>
            <Field id="company" label="Empresa" optional><input id="company" name="company" autoComplete="organization" className={inputCls} /></Field>
            <Field id="projectType" label="Tipo de projeto" optional><input id="projectType" name="projectType" placeholder="Ex.: moradia, edifício, interior" className={inputCls} /></Field>
            {lockArea && (
              <Field id="service" label="Serviço pretendido" optional>
                <select id="service" name="service" className={inputCls} defaultValue="">
                  <option value="">Ainda não sei</option>
                  <option>Renders de exteriores</option>
                  <option>Renders de interiores</option>
                  <option>Animação / vídeo</option>
                  <option>Vários dos anteriores</option>
                </select>
              </Field>
            )}
            <Field id="timeframe" label="Prazo indicativo" optional><input id="timeframe" name="timeframe" className={inputCls} /></Field>
          </>
        )}
      </div>

      <Field id="description" label="Descrição do projeto" required error={err("description")}>
        <textarea id="description" name="description" rows={5} required className={inputCls} {...aria("description")} />
      </Field>
      <div>
        <label htmlFor="attachments" className="block text-sm text-carvao">Anexar ficheiros <span className="text-mineral">(opcional)</span></label>
        <div className="mt-1">
          <input
            id="attachments"
            name="attachments"
            type="file"
            multiple
            accept={Object.keys(CONTACT_ATTACHMENT_TYPES).join(",")}
            className="peer sr-only"
            onChange={(event) => {
              addFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
            aria-describedby="attachments-help"
            aria-invalid={uploadError ? true : undefined}
          />
          <label htmlFor="attachments" className="inline-flex cursor-pointer border border-carvao bg-carvao px-4 py-2.5 text-sm text-osso transition-colors hover:border-areia-escura hover:bg-areia-escura peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-areia-escura">
            Escolher ficheiros
          </label>
        </div>
        <p id="attachments-help" className="mt-1 text-xs text-mineral">PDF, imagens JPG/PNG/WebP ou documentos DOC/DOCX/XLS/XLSX. Até 5 ficheiros, 8 MB no total.</p>
        {uploadError && <p role="alert" className="mt-2 text-sm text-red-800">{uploadError}</p>}
        {filePreviews.length > 0 && (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {filePreviews.map(({ file, url }) => {
              const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
              const mimeType = CONTACT_ATTACHMENT_TYPES[extension];
              return (
                <li key={`${file.name}-${file.lastModified}`} className="flex min-w-0 items-center gap-3 border border-bruma p-3">
                  {mimeType === "application/pdf" ? (
                    <iframe title={`Pré-visualização de ${file.name}`} src={url} className="h-20 w-20 shrink-0 border border-bruma" />
                  ) : mimeType.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={url} alt={`Pré-visualização de ${file.name}`} className="h-20 w-20 shrink-0 border border-bruma object-cover" />
                  ) : (
                    <span aria-hidden className="flex h-20 w-20 shrink-0 items-center justify-center border border-bruma text-xs uppercase text-mineral">{extension.slice(1)}</span>
                  )}
                  <div className="min-w-0">
                    <p className="break-all text-sm text-carvao">{file.name}</p>
                    <p className="text-xs text-mineral">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    <button type="button" className="mt-1 text-xs underline underline-offset-2" onClick={() => {
                      setFiles((current) => current.filter((item) => item !== file));
                      setUploadError("");
                    }}>Remover</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {area === "visualizacao" && <p className="text-sm text-mineral">Pode enviar plantas ou referências depois do primeiro contacto.</p>}

      {/* Honeypot: invisível para pessoas, tentador para bots */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-mineral">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4" {...aria("consent")} />
          <span>Aceito que a CS Group trate os meus dados para responder a este pedido, conforme a <Link href="/privacidade" className="underline underline-offset-2">política de privacidade</Link>.</span>
        </label>
        {err("consent") && <p id="consent-erro" className="mt-1 text-sm text-red-800">{err("consent")}</p>}
      </div>

      <div aria-live="polite">{status === "error" && <p role="alert" className="border border-red-800 p-3 text-sm text-red-800">{message}</p>}</div>

      <button type="submit" disabled={status === "sending"} className="border border-carvao bg-carvao px-8 py-3 text-osso transition-colors duration-base hover:bg-areia-escura hover:border-areia-escura disabled:opacity-60">
        {status === "sending" ? "A enviar…" : area === "construcao" ? "Enviar pedido de orçamento" : "Enviar pedido de orçamento 3D"}
      </button>
    </form>
  );
}
