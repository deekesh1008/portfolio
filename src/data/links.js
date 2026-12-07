// ============================================================================
// Centralized External Links Configuration & Strict URL Sanitization
// Replace any "#" placeholder with a real https:// URL to activate its link.
// ============================================================================

const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:', 'tel:']);

export const LINKS = {
  contact: {
    email: 'deekeshmeena2@gmail.com',
    mailtoOpportunity:
      'mailto:deekeshmeena2@gmail.com?subject=Opportunity%20for%20Deekesh%20Meena%20(Data%20%2F%20AI%20%2F%20Python%20%2F%20FastAPI)',
    phoneHref: 'tel:+917879512082',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/deekeshmeena1008/',
    github: 'https://github.com/deekesh1008',
  },
  projects: {
    multiSourceAnalytics: {
      live: 'https://relu-challenge-dashboard.onrender.com/',
      github: 'https://github.com/deekesh1008/relu-challenge-dashboard',
    },
    aivoa: {
      github: 'https://github.com/deekesh1008/AIVOA-Customer-Complaint-System',
    },
    multiSourceAiChat: {
      github: '#', // Add link when repository is public
    },
    superMartAnalytics: {
      live: '#', // Add link when dashboard or repo is published
    },
  },
  credentials: {
    oracleAiFoundations: '#', // Add link to Oracle credential badge/PDF
    nptelOop:
      'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs34/Course/NPTEL25CS34S64280160804308184.pdf',
    hackerrankSql: '#', // Add link to HackerRank SQL certificate
    codeClash: '#', // Add link to Code Clash certificate/post if available
  },
};

/**
 * Validates and sanitizes an external or contact URL.
 * Allows only https:, mailto:, and tel: schemes to block javascript:/data: injection.
 * Returns the trimmed URL if safe, or null if placeholder ("#") or untrusted.
 */
export function getSafeUrl(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return null;

  try {
    const parsed = new URL(trimmed);
    if (ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Returns true only when a real, safe URL is configured.
 */
export function isValidLink(url) {
  return getSafeUrl(url) !== null;
}

/**
 * Standard security attributes for all external links opening in a new tab.
 */
export const EXTERNAL_LINK_ATTRS = {
  target: '_blank',
  rel: 'noopener noreferrer',
  referrerPolicy: 'no-referrer',
};
