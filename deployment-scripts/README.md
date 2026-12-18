# Deployment scripts

## Production on Coolify

Use the repository's [production Compose file](../compose.production.yml). It runs
the frontend and API in the Marketplace container, with separate MongoDB, Redis,
Keycloak, and Keycloak PostgreSQL services. Cyberchain runs outside the stack.

Keep the **repository** Actions variable `COOLIFY_DEPLOY_ENABLED` set to
`false` until the first manual deployment and SSO checks have succeeded.
An unset variable also keeps deployment disabled. The validation job checks
the Compose definition and prepares the realm without production credentials.

1. Once the Compose file is on the application's tracked branch, set the build
   strategy to **Docker Compose**, the base directory to `/`, and the Compose
   location to `/compose.production.yml`. Save and load the definition.
2. Assign HTTPS domains to **marketplace** (internal port `80`) and **keycloak**
   (internal port `8080`). Set `MARKETPLACE_PUBLIC_URL` and `KEYCLOAK_PUBLIC_URL`
   to those HTTPS origins without a trailing slash. You can use temporary HTTPS
   domains for the first deployment. MongoDB, Redis, and PostgreSQL use the
   Compose network.
3. Set `INITIAL_USER_NAME` for the Marketplace and `KC_BOOTSTRAP_ADMIN_USERNAME`
   for Keycloak administration. Keep the two accounts separate. Coolify generates
   the `SERVICE_PASSWORD_64_*` secrets on the first configuration. Keep those
   values stable between deployments. If you enter the MongoDB application
   password yourself, use an alphanumeric value so it works in the connection URI.
4. Set `BLOCKCHAIN_NODE_RPC_URL`, `BLOCKCHAIN_NODE_PROTOCOL`, and
   `BLOCKCHAIN_NETWORK_ID` for the client's reachable RPC endpoint. Enter the
   deployed `CONTRACT_*` addresses and the authorized signing credentials.
   Select `BLOCKCHAIN_PK_ADMIN_TYPE` and supply the matching EC or ML-DSA
   variables. See the [backend configuration](../web-application/backend/CONFIG.md#blockchain-configuration).
5. Deploy from Coolify once and check that all services become healthy. The
   Marketplace prepares the MongoDB indexes before starting. Configure Keycloak
   [SMTP](../web-application/keycloak/README.md#email-verification-and-smtp)
   before testing registration and identify a Marketplace administrator for the
   first login. The initial import configures the Marketplace client. If the
   public URL changes after the first deployment, update the client's redirect
   URI, web origin, and post-logout redirect URI in Keycloak as well as the
   Coolify domains and URL variables. An existing realm is skipped on import.
   When restoring an existing realm, assign the `kc-admin-api` default client
   scope to the `itaas-dlt` client for Marketplace administration on Keycloak 26.8.3.
6. For deployment from GitHub Actions, keep **Auto deploy** in
   **Manual deployments only**. In the GitHub `production` environment, set
   `COOLIFY_DEPLOY_WEBHOOK` from the **Webhooks** tab of this application and
   store a Coolify token with **Deploy** access to this application only as
   the secret `COOLIFY_API_TOKEN`. Restrict this environment to the `main`
   branch. Rotate the token before it expires.
7. To enable deployment, change the **repository** Actions variable
   `COOLIFY_DEPLOY_ENABLED` to `true`. Each push to `main` or manual run
   from `main` will request a deployment after validation. Set the variable
   to `false` to stop future requests. Check the deployment in Coolify, as
   the workflow only confirms that Coolify has queued it.

The Compose file defines its own persistent volumes. For a migration, restore
existing application and identity data into the corresponding volumes before
switching traffic to this stack.

## Linux with systemd

Follow the [deployment guide](DEPLOYMENT_GUIDE.md) to run the application on a Linux server with systemd, production credentials, and HTTPS.

For a local evaluation, use the [Docker quick start](../README.md#local-quick-start).
