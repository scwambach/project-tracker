// One shared password (TRACKER_PASSWORD) guards the page and the API, because both show details of private repos.
// It uses the browser's own sign-in box (HTTP Basic auth). Any username works; only the password is checked.

async function digest(text: string) {
  const bytes = new TextEncoder().encode(text);
  return new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
}

async function matches(given: string, expected: string) {
  // Compare hashes in full, so timing doesn't reveal how much of a guess was right.
  const [a, b] = await Promise.all([digest(given), digest(expected)]);
  return a.reduce((diff, byte, i) => diff | (byte ^ b[i]), 0) === 0;
}

function givenPassword(header: string | null) {
  const encoded = header?.match(/^Basic ([A-Za-z0-9+/=]+)$/i)?.[1];
  if (!encoded) return null;
  try {
    const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const colon = decoded.indexOf(":");
    return colon < 0 ? null : decoded.slice(colon + 1);
  } catch {
    return null;
  }
}

/** Returns a response that blocks the request, or null when it may continue. */
export async function requireSignIn(request: Request) {
  const expected = process.env.TRACKER_PASSWORD;
  const headers = { "Cache-Control": "no-store" };

  if (!expected) {
    if (process.env.NODE_ENV === "development") return null;
    // Stay locked rather than fall open when the password is missing.
    return new Response("TRACKER_PASSWORD is not set on the server.", {
      status: 503,
      headers,
    });
  }

  const given = givenPassword(request.headers.get("authorization"));
  if (given !== null && (await matches(given, expected))) return null;

  return new Response("Sign in to see the project tracker.", {
    status: 401,
    headers: {
      ...headers,
      "WWW-Authenticate": 'Basic realm="Project Tracker", charset="UTF-8"',
    },
  });
}
