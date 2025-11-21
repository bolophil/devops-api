# DevOps Portfolio API — CI/CD + Docker + Ansible Deployment

This project demonstrates an end-to-end DevOps workflow: a small containerized API, automated deployment with Ansible, and a full CI/CD pipeline powered by GitHub Actions. It showcases practical skills used by DevOps and Platform Engineers in real environments.

## 🚀 Overview

The application is a lightweight Node.js/Express API packaged as a Docker container and deployed to a remote Linux server.  
A GitHub Actions pipeline handles testing, image building, pushing to a registry, and triggering an automated Ansible deployment.

This represents a realistic production lifecycle:  
**code → test → container → registry → deploy → running service**

---

## 🔧 Technology Stack

### Application
- Node.js + Express  
- REST API endpoints (`/health`, `/api/hello`)

### Containerization
- Docker  
- Small Alpine base image  
- Production-only dependencies

### Deployment
- Ansible automation  
- Docker container running on a remote VM  
- Auto-pull, stop, and restart of application container

### CI/CD
- GitHub Actions  
- Build, test, push image  
- SCP + SSH execution of deployment playbook  
- Secrets stored securely in GitHub Actions

### Hosting
- Works with any Linux VM (EC2, DigitalOcean, Linode, Proxmox, homelab, etc.)

---

## ⚙️ How the Pipeline Works

### 1. Commit to `main`
Code is pushed → GitHub Actions triggers automatically.

### 2. CI Stage
- Install dependencies  
- Run test script  
- Validate the app builds cleanly  

### 3. Build & Push Docker Image
- Build the container  
- Tag it with `latest`  
- Tag it with the commit SHA  
- Push to Docker Hub (or GHCR)

### 4. Ansible Deployment Stage
GitHub Actions:

1. Uploads the `ansible/` directory to the server  
2. SSHes into the server  
3. Ensures Ansible + Docker exist  
4. Runs the playbook  
5. The server:
   - Pulls latest image  
   - Stops old container  
   - Starts new version on port 80  

End result: the API is always up-to-date with each push to `main`.

---

## 🖥️ Running Locally

### Install dependencies
```bash
npm install
```
## 🖥️ Run Dev Server

```bash
npm run dev
```

## Test Endpoints

```bash
http://localhost:3000/health
http://localhost:3000/api/hello
```

### 🐳 Using Docker Locally
## Build image
```bash
docker build -t devops-portfolio-api .
```
## Run container
```bash
docker run -p 3000:3000 devops-portfolio-api
```
## 🔐 GitHub Secrets Required

| Secret Name       | Description                          |
|-------------------|--------------------------------------|
| **DOCKERHUB_USERNAME** | Your Docker Hub username |
| **DOCKERHUB_TOKEN**    | Docker Hub access token |
| **SSH_HOST**           | Remote VM IP or hostname |
| **SSH_USER**           | SSH username (e.g., `ubuntu`) |
| **SSH_PRIVATE_KEY**    | Private key for GitHub Actions SSH |

---

## 📦 What This Project Demonstrates

- ✔️ Ability to containerize an application  
- ✔️ Understanding of CI/CD pipelines  
- ✔️ Automated deployment with Ansible  
- ✔️ Secure secret handling in GitHub Actions  
- ✔️ Real-world DevOps workflow knowledge  
- ✔️ Docker best practices (lightweight, production-grade images)  
- ✔️ Cloud/server integration and automation  

---

## 🧩 Extensions (Future Improvements)

- Deploy to Kubernetes (k3s / minikube)  
- Add Terraform for server provisioning  
- Implement ArgoCD GitOps workflow  
- Add NGINX reverse proxy + HTTPS  
- Add Prometheus + Grafana monitoring  
- Add blue/green or canary deployments  
- Add logging pipeline (Loki / Promtail)  

