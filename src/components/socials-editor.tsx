"use client";

import { ExternalLink, Plus, Trash2 } from "lucide-react";
import type { Social } from "@/lib/creator-store";
import { PLATFORM_NAMES, SOCIAL_ERROR, socialUrl } from "@/lib/socials";

/** Rows of platform + handle/link + followers. Each handle is checked and previewed as a real link. */
export function SocialsEditor({ socials, onChange, idPrefix = "s" }: { socials: Social[]; onChange: (s: Social[]) => void; idPrefix?: string }) {
  const update = (i: number, patch: Partial<Social>) => onChange(socials.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const nextPlatform = PLATFORM_NAMES.find((p) => !socials.some((s) => s.platform === p)) ?? PLATFORM_NAMES[0];

  return (
    <div className="space-y-4">
      {socials.map((s, i) => {
        const url = socialUrl(s.platform, s.handle);
        const invalid = s.handle.trim() !== "" && !url;
        return (
          <div key={i} className="grid gap-3 border-b border-ink/10 pb-4 sm:grid-cols-[1fr_1.6fr_0.9fr_auto] sm:items-start">
            <div>
              <label htmlFor={`${idPrefix}-plat-${i}`} className="field-label">Platform</label>
              <select id={`${idPrefix}-plat-${i}`} value={s.platform} onChange={(e) => update(i, { platform: e.target.value })} className="field cursor-pointer">
                {PLATFORM_NAMES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={`${idPrefix}-handle-${i}`} className="field-label">Handle or profile link <span className="text-muted">*</span></label>
              <input
                id={`${idPrefix}-handle-${i}`}
                required
                placeholder="@yourname"
                value={s.handle}
                aria-invalid={invalid || undefined}
                aria-describedby={`${idPrefix}-handle-${i}-hint`}
                onChange={(e) => {
                  const v = e.target.value;
                  e.target.setCustomValidity(v.trim() && !socialUrl(s.platform, v) ? SOCIAL_ERROR(s.platform) : "");
                  update(i, { handle: v });
                }}
                className={`field ${invalid ? "border-ink" : ""}`}
              />
              <p id={`${idPrefix}-handle-${i}-hint`} className="mt-1.5 text-sm text-muted">
                {invalid ? SOCIAL_ERROR(s.platform) : url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all underline underline-offset-4">
                    {url.replace(/^https:\/\/(www\.)?/, "")} <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : "Your @handle or a link to your profile."}
              </p>
            </div>
            <div>
              <label htmlFor={`${idPrefix}-followers-${i}`} className="field-label">Followers</label>
              <input id={`${idPrefix}-followers-${i}`} type="number" min={0} inputMode="numeric" value={s.followers} onChange={(e) => update(i, { followers: e.target.value })} className="field" />
            </div>
            <button
              type="button"
              disabled={socials.length === 1}
              onClick={() => onChange(socials.filter((_, j) => j !== i))}
              aria-label={`Remove ${s.platform} account`}
              className="btn mt-0 px-3 text-muted hover:bg-white/60 hover:text-ink sm:mt-7"
            >
              <Trash2 className="size-5" />
            </button>
          </div>
        );
      })}
      {socials.length < PLATFORM_NAMES.length && (
        <button type="button" onClick={() => onChange([...socials, { platform: nextPlatform, handle: "", followers: "" }])} className="btn-outline">
          <Plus className="size-4" aria-hidden="true" /> Add another account
        </button>
      )}
    </div>
  );
}
