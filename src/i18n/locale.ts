import { cookies, headers } from "next/headers";
import { defaultLocale, isLocale, localeCookieName } from "./config";
import type { Locale } from "./config";

export async function getLocale(): Promise<Locale> {
  // 1. Try to read the custom x-locale header set by our middleware rewrite
  try {
    const headersList = await headers();
    const headerLocale = headersList.get("x-locale");
    if (isLocale(headerLocale)) {
      return headerLocale;
    }
  } catch (e) {
    // Might fail during static optimization
  }

  // 2. Try to read from cookie
  try {
    const cookieStore = await cookies();
    const value = cookieStore.get(localeCookieName)?.value;
    if (isLocale(value)) {
      return value;
    }
  } catch (e) {
    // Might fail during static optimization
  }

  return defaultLocale;
}

