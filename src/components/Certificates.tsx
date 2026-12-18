import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "../data/certificates";

export function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        Certifications &amp; <span className="text-orange-400">Achievements</span>
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {CERTIFICATES.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1424]/70 p-5 transition-colors hover:border-orange-500/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
                  <Award className="h-4 w-4" />
                  {cert.type}
                </span>
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-300">
                  {cert.year}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-white">{cert.title}</h3>
              <p className="text-xs font-medium text-slate-400">{cert.issuer}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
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
          </motion.div>
        ))}
      </div>
    </section>
  );
}
