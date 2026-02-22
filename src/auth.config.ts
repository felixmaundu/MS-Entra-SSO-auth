// Use type-only import for Configuration (fixes verbatimModuleSyntax error)
import type { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "ff03f4d5-8251-4fe9-973a-7071a8bce950",          // ← replace
    authority: "https://login.microsoftonline.com/27d4cd7a-28aa-4157-9f5a-d83fe33dbd04",  // ← replace (or use "common" for multi-tenant/personal)
    redirectUri: "http://localhost:5173",      // must exactly match your app registration
  },
  cache: {
    cacheLocation: "sessionStorage",           // "sessionStorage" (default & more secure) or "localStorage"
    // secureCookies: false,                   // optional, only if you ever need cookies (rare)
    // claimsBasedCachingEnabled: true,        // optional - enables claims-based token caching if you use extra claims
  },
  // Optional: system logger if you want debug output
  // system: {
  //   loggerOptions: {
  //     loggerCallback: (level, message, containsPii) => {
  //       if (containsPii) return;
  //       switch (level) {
  //         case LogLevel.Error: console.error(message); return;
  //         case LogLevel.Info:  console.info(message);  return;
  //         case LogLevel.Verbose: console.debug(message); return;
  //         case LogLevel.Warning: console.warn(message); return;
  //       }
  //     }
  //   }
  // }
};

export const loginRequest = {
  scopes: ["User.Read"],  // or ["openid", "profile", "email", "User.Read"]
};