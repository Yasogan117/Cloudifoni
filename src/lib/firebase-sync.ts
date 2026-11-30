// Best-effort mirroring of Cloudifoni app data into Firebase Firestore.
// Every helper: browser-only, never throws, never blocks the UI — the app keeps
// working even when Firebase is unreachable or rules deny the write.
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebaseFirestore } from "./firebase";
import type { RecoveryPlan } from "./recovery";

export type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
};

export type RecoveryEventPayload = {
  scenario: string;
  plan: RecoveryPlan;
  eventId: string;
};

/**
 * True when the Firestore write was attempted and accepted (or silently skipped
 * because Firebase is unavailable). Never throws.
 */
async function tryAddDoc(
  collectionName: string,
  data: Record<string, unknown>
): Promise<boolean> {
  const fs = getFirebaseFirestore();
  if (!fs) return false; // SSR or init failure — skip silently
  try {
    await addDoc(collection(fs, collectionName), {
      ...data,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (e) {
    console.error(`[firebase-sync] ${collectionName} write failed:`, e);
    return false;
  }
}

/** Mirror a contact-form enquiry → Firestore collection `enquiries`. */
export function saveEnquiryToFirebase(data: EnquiryPayload): Promise<boolean> {
  return tryAddDoc("enquiries", {
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    service: data.service,
    message: data.message,
    status: "new",
  });
}

/** Mirror a newsletter signup → Firestore collection `subscribers`. */
export function saveSubscriberToFirebase(email: string): Promise<boolean> {
  return tryAddDoc("subscribers", { email });
}

/** Mirror a Sentinel recovery run → Firestore collection `recoveryEvents`. */
export function saveRecoveryEventToFirebase(
  data: RecoveryEventPayload
): Promise<boolean> {
  return tryAddDoc("recoveryEvents", {
    scenario: data.scenario,
    severity: data.plan.severity,
    summary: data.plan.summary,
    rtoMinutes: data.plan.rtoMinutes,
    rpoMinutes: data.plan.rpoMinutes,
    steps: data.plan.steps,
    source: "console",
    eventId: data.eventId,
  });
}
