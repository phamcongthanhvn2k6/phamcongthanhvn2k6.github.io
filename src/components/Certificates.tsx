import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "../data/certificates";
import { SpotlightCard } from "./SpotlightCard";

export function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <span className="font-mono-code text-xs uppercase tracking-widest text-orange-400">
          03 / Credentials
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
          Certifications &amp; Achievements
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {CERTIFICATES.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-orange-400">
                    <Award className="h-4 w-4" />
                    {cert.type}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-code text-xs text-zinc-400">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{cert.title}</h3>
                <p className="text-xs font-medium text-zinc-400">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {cert.description}
                </p>
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-orange-400 hover:underline"
                >
                  View Credential
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
