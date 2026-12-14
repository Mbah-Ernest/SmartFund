#!/usr/bin/env bash
# Runs on a fresh Ubuntu 24.04 Droplet as root. Idempotent — safe to re-run.
# Installs Docker, clones SmartFund, generates secrets, brings up the stack.

set -euo pipefail

log() { printf '\n\033[1;34m==>\033[0m %s\n' "$*"; }

# ---- 1. System updates + firewall ------------------------------------------
log "Updating apt and configuring firewall"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get -yq install ca-certificates curl gnupg ufw git openssl >/dev/null

ufw allow OpenSSH >/dev/null
ufw allow http     >/dev/null
ufw allow https    >/dev/null
ufw --force enable >/dev/null

# ---- 2. Install Docker ------------------------------------------------------
if ! command -v docker >/dev/null 2>&1; then
  log "Installing Docker Engine + Compose plugin"
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  chmod a+r /etc/apt/keyrings/docker.gpg
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" \
      > /etc/apt/sources.list.d/docker.list
  apt-get update -qq
  apt-get -yq install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin >/dev/null
else
  log "Docker already installed"
fi

# ---- 3. Clone repo ----------------------------------------------------------
APP_DIR=/opt/smartfund
if [ ! -d "$APP_DIR/.git" ]; then
  log "Cloning repo to $APP_DIR"
  git clone --branch feature/transaction-intelligence https://github.com/Mbah-Ernest/SmartFund.git "$APP_DIR"
else
  log "Repo already present — pulling latest"
  git -C "$APP_DIR" fetch origin feature/transaction-intelligence
  git -C "$APP_DIR" checkout feature/transaction-intelligence
  git -C "$APP_DIR" reset --hard origin/feature/transaction-intelligence
fi
cd "$APP_DIR"

# ---- 4. Generate secrets if .env doesn't exist ------------------------------
if [ ! -f .env ]; then
  log "Generating .env with strong secrets"
  SQL_PWD="$(openssl rand -base64 24 | tr -d '/+=' | head -c 24)_A1!"
  JWT_KEY="$(openssl rand -base64 64 | tr -d '\n')"
  ADMIN_PWD="$(openssl rand -base64 24 | tr -d '/+=' | head -c 24)"

  cp .env.example .env
  sed -i "s|MSSQL_SA_PASSWORD=.*|MSSQL_SA_PASSWORD=${SQL_PWD}|" .env
  sed -i "s|JWT_KEY=.*|JWT_KEY=${JWT_KEY}|" .env
  sed -i "s|AUTH_PASSWORD=.*|AUTH_PASSWORD=${ADMIN_PWD}|" .env
  chmod 600 .env

  # Save the human-readable login info to a root-only file for retrieval.
  cat > /root/smartfund-credentials.txt <<EOF
SmartFund admin login
=====================
Username : admin
Password : ${ADMIN_PWD}

Other secrets (do not share):
  MSSQL_SA_PASSWORD = ${SQL_PWD}
  JWT_KEY           = ${JWT_KEY}
EOF
  chmod 600 /root/smartfund-credentials.txt
else
  log ".env already exists — keeping existing secrets"
fi

# ---- 5. Build and start the stack ------------------------------------------
log "docker compose up -d --build (first run pulls SQL Server, takes a few minutes)"
docker compose up -d --build

log "Waiting for API healthcheck (up to 5 minutes)"
for i in $(seq 1 60); do
  if curl -fsS http://localhost/ >/dev/null 2>&1; then
    log "Front door is responding"
    break
  fi
  sleep 5
done

# ---- 6. Print status --------------------------------------------------------
log "Container status:"
docker compose ps

log "Last 20 lines of API log:"
docker compose logs --tail=20 api || true

log "Bootstrap complete. Credentials saved to /root/smartfund-credentials.txt"
cat /root/smartfund-credentials.txt
