const fs = require("node:fs");

const realm = JSON.parse(fs.readFileSync("realm-export.json", "utf8"));
const marketplaceClient = realm.clients.find((client) => client.clientId === "itaas-dlt");
const marketplaceUrl = "${MARKETPLACE_PUBLIC_URL}";

marketplaceClient.secret = "${MARKETPLACE_OIDC_CLIENT_SECRET}";
marketplaceClient.redirectUris = [marketplaceUrl + "/callbacks/keycloak"];
marketplaceClient.webOrigins = [marketplaceUrl];
marketplaceClient.attributes["post.logout.redirect.uris"] = marketplaceUrl + "/login";
marketplaceClient.defaultClientScopes.push("kc-admin-api");

// Flowise is deployed separately and its development client must not be imported.
realm.clients = realm.clients.filter((client) => client.clientId !== "flowise");

fs.writeFileSync("itaas-dlt-realm.json", JSON.stringify(realm, null, 2) + "\n");
