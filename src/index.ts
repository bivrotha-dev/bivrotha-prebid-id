// Prebid userId submodule for the Bivrotha Network ID. Reads the first-party id the SDK stored,
// and only when TCF purpose 1 is consented (read) and purposes 1 and 4 for emit (eids).
export interface BivrothaIdConfig {
  params?: { storageKey?: string };
}
interface ConsentData {
  gdprApplies?: boolean;
  vendorData?: { purpose?: { consents?: Record<string, boolean> } };
  gdpr?: ConsentData;
}

const READ = [1];
const EMIT = [1, 4];

/** GDPR in scope requires every listed purpose; out of scope passes. Missing data fails closed. */
export function purposesGranted(c: ConsentData | undefined, purposes: number[]): boolean {
  const g = c?.gdpr ?? c;
  if (!g?.gdprApplies) return !!g && g.gdprApplies === false;
  const p = g.vendorData?.purpose?.consents;
  return !!p && purposes.every((n) => p[n] === true);
}

function stored(key: string): string | undefined {
  try {
    return localStorage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

export const bivrothaIdSubmodule = {
  name: "bivrothaId",
  eids: { bivrothaId: { source: "bivrotha.com", atype: 1 } },
  decode: (value: string) => (value ? { bivrothaId: value } : undefined),
  getId(config: BivrothaIdConfig, consent?: ConsentData) {
    const id = purposesGranted(consent, READ)
      ? stored(config?.params?.storageKey ?? "bv_nid")
      : undefined;
    return id && purposesGranted(consent, EMIT) ? { id } : undefined;
  },
};
