# 🧬 Biometric Bypass (ShadowCorp CTF)

An advanced, multi-stage penetration testing lab focusing on web exploitation, microservice pivoting, AI pipeline vulnerabilities (deserialization), and Linux privilege escalation.

This lab is designed to mimic a modern enterprise environment where a public-facing web gateway interacts with a strictly isolated internal Machine Learning inference engine.

## 🏗️ Architecture

* **Frontend:** React.js Portal (Simulated)  
* **API Gateway (DMZ):** Python Flask API vulnerable to OS Command Injection via ImageMagick processing.  
* **ML Backend (Internal):** Python FastAPI service vulnerable to insecure pickle deserialization.  
* **Infrastructure:** Docker Compose with strict public\_net and internal\_net segmentation.

## 🚀 Setup Instructions

Ensure you have Docker and Docker Compose installed on your host machine.

1. Clone this repository: git clone https://github.com/YOUR\_USERNAME/biometric-bypass.git  
2. Navigate to the directory: cd biometric-bypass  
3. Build and launch the environment:  
   sudo docker compose up \--build \-d

4. Access the web portal at http://localhost:80 (or your host VM's IP).  
5. Add shadowcorp.local to your /etc/hosts file if desired for realism.

## 🏆 CTF Scoring System (1000 Total Points)

This lab is structured for a 1000-point capture-the-flag scoring model, rewarding players for distinct phases of the kill chain.

| Stage | Objective | Difficulty | Points |
| :---- | :---- | :---- | :---- |
| **1\. Reconnaissance** | Identify the API gateway endpoints and processing frameworks. | Easy | 100 |
| **2\. Perimeter Breach** | Bypass file upload restrictions and achieve RCE on the API Gateway. | Medium | 200 |
| **3\. Internal Pivot** | Map the internal Docker network and discover the hidden ML API. | Medium | 150 |
| **4\. AI Pipeline Exploit** | Exploit Python deserialization to gain a shell on the isolated ML server. | Hard | 300 |
| **5\. Privilege Escalation** | Abuse sudo and LD\_PRELOAD to compile a malicious library and gain root. | Hard | 250 |

### Flags

* User Flag:** Located at /home/ml-user/user.txt (After Stage 4\)  
* Root Flag:** Located at /root/root.txt (After Stage 5\)

## ⚠️ Disclaimer

This environment is intentionally vulnerable. **Do not deploy this on a public-facing server or production network.** Run this only in isolated local or virtualized environments.