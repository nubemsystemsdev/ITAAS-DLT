FROM node:24.22.1-alpine AS realm
WORKDIR /realm
COPY web-application/keycloak/realm-export.json ./realm-export.json
COPY deployment-scripts/keycloak/prepare-realm.cjs ./prepare-realm.cjs
RUN node prepare-realm.cjs

FROM quay.io/keycloak/keycloak:26.8.3
COPY --from=realm /realm/itaas-dlt-realm.json /opt/keycloak/data/import/itaas-dlt-realm.json
COPY web-application/keycloak/theme/nubem/ /opt/keycloak/themes/nubem/
