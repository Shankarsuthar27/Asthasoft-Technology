export interface ScopingLeadEmailPayload {
  name?: string;
  fullName: string;
  email: string;
  countryCode?: string;
  phone: string;
  contactNumber?: string;
  service?: string;
  serviceRequired?: string;
  projectDescription?: string;
  ndaRequested?: boolean;
  requestNDA?: boolean;
  source?: string;
  ticketId?: string;
  budget?: string;
  timeline?: string;
  preferredTime?: string;
  mathCaptchaAnswer?: number;
  mathChallenge?: {
    num1: number;
    num2: number;
    operator: string;
    answer: number;
  };
}

/**
 * Dispatches scoping session lead details to ADMIN_EMAIL via:
 * 1. Primary: Hostinger PHP API bridge (/api/send-scoping-email.php)
 * 2. Secondary: Node/Vite/Vercel serverless bridge (/api/send-scoping-email)
 */
export async function sendLeadEmailNotification(
  payload: ScopingLeadEmailPayload
): Promise<{ success: boolean; data?: any; error?: any }> {
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'hostelsuthar@gmail.com';

  const contactNumber =
    payload.contactNumber ||
    (payload.countryCode ? `${payload.countryCode} ${payload.phone}` : payload.phone);

  const normalizedPayload = {
    ...payload,
    name: payload.name || payload.fullName,
    fullName: payload.fullName || payload.name || 'Prospective Client',
    adminEmail,
    contactNumber,
    phone: payload.phone || contactNumber,
    countryCode: payload.countryCode || '+91',
    serviceRequired: payload.serviceRequired || payload.service || 'Custom Enterprise Software',
    service: payload.service || payload.serviceRequired || 'Custom Enterprise Software',
    projectDescription: payload.projectDescription || 'No description provided.',
    requestNDA: payload.requestNDA !== undefined ? payload.requestNDA : (payload.ndaRequested ?? true),
    ndaRequested: payload.ndaRequested !== undefined ? payload.ndaRequested : (payload.requestNDA ?? true),
    source: payload.source || 'Asthasoft Web Portal',
    ticketId: payload.ticketId || `ASTHA-${Date.now().toString(36).toUpperCase()}`,
  };

  // List of endpoints to try in order of deployment compatibility
  const endpoints = ['/api/send-scoping-email.php', '/api/send-scoping-email'];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(normalizedPayload),
      });

      const contentType = response.headers.get('content-type') || '';

      // If server returned HTML (e.g. SPA fallback to index.html), this endpoint was not executed by a server
      if (!contentType.includes('application/json')) {
        console.warn(`[Lead Notification] Endpoint ${endpoint} returned non-JSON (${contentType}), likely SPA fallback. Trying next...`);
        continue;
      }

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === true || data.id || data.resendId)) {
        console.log(`✅ [Lead Notification] Successfully dispatched to ${adminEmail} via ${endpoint}:`, data);
        return { success: true, data };
      }

      console.warn(`[Lead Notification] ${endpoint} returned status ${response.status}:`, data);
    } catch (endpointError) {
      console.warn(`[Lead Notification] Network error trying ${endpoint}:`, endpointError);
    }
  }

  return { success: false, error: 'Failed to deliver notification email through available channels.' };
}
