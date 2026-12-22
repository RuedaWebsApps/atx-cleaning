// ============================================================================
// CONFIGURACIÓN DE GOOGLE SHEETS — CALIFICACIONES ATX STAR CLEANING (ARKNICA)
// Carpeta Drive: G:\Mi unidad\Clientes - Formularios y Sheets\ATX Star Cleaning
// Hoja: "Calificaciones - ATX Star Cleaning"
// Enlace: https://docs.google.com/spreadsheets/d/1IjzaMEIoAtT6gC-i0traOr5vpFfIa25FYEKWy66e2A4/edit#gid=0
// ============================================================================

/**
 * Pega aquí la URL de implementación de Google Apps Script (termina en /exec)
 * generada con el código de `google-apps-script/Code.gs`,
 * o configúrala en Vercel como `VITE_REVIEWS_SCRIPT_URL`.
 */
const CUSTOM_APPS_SCRIPT_URL = '';

const envMeta = import.meta as unknown as { env?: Record<string, string | undefined> };

export const REVIEWS_CONFIG = {
  spreadsheetId: '1IjzaMEIoAtT6gC-i0traOr5vpFfIa25FYEKWy66e2A4',
  gid: '0',
  appsScriptUrl: (envMeta?.env?.VITE_REVIEWS_SCRIPT_URL || CUSTOM_APPS_SCRIPT_URL || '').trim(),
  localStorageKey: 'atx_star_cleaning_reviews_v2',
} as const;

export interface ClientReview {
  id: string;
  createdAt: string;
  name: string;
  rating: number; // 1 to 5
  service: string;
  comment: string;
  location: string;
  lang?: string;
}

export interface NewReviewInput {
  name: string;
  rating: number;
  service: string;
  comment: string;
  location: string;
  lang: 'en' | 'es';
  website_hp?: string; // Honeypot anti-spam
}

export interface SubmitReviewResult {
  ok: boolean;
  review?: ClientReview;
  syncedToSheet: boolean;
  errorMessage?: string;
}

function readLocalReviews(): ClientReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REVIEWS_CONFIG.localStorageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ClientReview =>
        Boolean(item && typeof item.name === 'string' && typeof item.rating === 'number')
    );
  } catch {
    return [];
  }
}

function saveLocalReview(review: ClientReview): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = readLocalReviews();
    const updated = [review, ...existing].slice(0, 30);
    window.localStorage.setItem(REVIEWS_CONFIG.localStorageKey, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

function mergeReviews(remote: ClientReview[], local: ClientReview[]): ClientReview[] {
  const seen = new Set<string>();
  const combined: ClientReview[] = [];

  for (const item of [...remote, ...local]) {
    const fingerprint = `${item.name.trim().toLowerCase()}|${item.rating}|${item.comment.trim().toLowerCase().slice(0, 60)}`;
    if (!seen.has(fingerprint)) {
      seen.add(fingerprint);
      combined.push(item);
    }
  }

  return combined.sort((a, b) => {
    const timeA = Date.parse(a.createdAt) || 0;
    const timeB = Date.parse(b.createdAt) || 0;
    return timeB - timeA;
  });
}

/**
 * Obtiene las calificaciones desde Google Sheets (vía Apps Script) + caché local
 */
export async function fetchClientReviews(): Promise<ClientReview[]> {
  const local = readLocalReviews();

  if (REVIEWS_CONFIG.appsScriptUrl) {
    try {
      const sep = REVIEWS_CONFIG.appsScriptUrl.includes('?') ? '&' : '?';
      const response = await fetch(`${REVIEWS_CONFIG.appsScriptUrl}${sep}action=list`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.status === 'success' && Array.isArray(data.reviews)) {
          return mergeReviews(data.reviews as ClientReview[], local);
        }
      }
    } catch (err) {
      console.warn('[Reviews] Apps Script fetch fallback:', err);
    }
  }

  return local;
}

/**
 * Envía una nueva calificación de 1 a 5 estrellas y comentario a la hoja "Calificaciones - ATX Star Cleaning"
 */
export async function submitClientReview(input: NewReviewInput): Promise<SubmitReviewResult> {
  if (input.website_hp && input.website_hp.trim().length > 0) {
    return { ok: true, syncedToSheet: false };
  }

  const cleanName = input.name.trim();
  const cleanComment = input.comment.trim();
  const cleanLocation = input.location.trim() || 'Austin, TX';
  const cleanRating = Math.max(1, Math.min(5, Math.round(input.rating)));

  const optimisticReview: ClientReview = {
    id: `local-${Date.now()}`,
    createdAt: new Date().toISOString(),
    name: cleanName,
    rating: cleanRating,
    service: input.service,
    comment: cleanComment,
    location: cleanLocation,
    lang: input.lang,
  };

  if (!REVIEWS_CONFIG.appsScriptUrl) {
    saveLocalReview(optimisticReview);
    return {
      ok: true,
      review: optimisticReview,
      syncedToSheet: false,
    };
  }

  try {
    const response = await fetch(REVIEWS_CONFIG.appsScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        spreadsheetId: REVIEWS_CONFIG.spreadsheetId,
        name: cleanName,
        rating: cleanRating,
        service: input.service,
        comment: cleanComment,
        location: cleanLocation,
        lang: input.lang,
        website_hp: input.website_hp || '',
      }),
    });

    let savedReview = optimisticReview;
    try {
      const resJson = await response.json();
      if (resJson?.status === 'error') {
        return {
          ok: false,
          syncedToSheet: false,
          errorMessage: resJson.message,
        };
      }
      if (resJson?.review) {
        savedReview = resJson.review as ClientReview;
      }
    } catch {
      // Redirect success fallback
    }

    saveLocalReview(savedReview);
    return {
      ok: true,
      review: savedReview,
      syncedToSheet: true,
    };
  } catch (error) {
    console.error('[Reviews] Error posting to Google Apps Script:', error);
    return {
      ok: false,
      syncedToSheet: false,
      errorMessage: error instanceof Error ? error.message : 'Network error',
    };
  }
}
