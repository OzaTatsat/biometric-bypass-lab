FROM python:3.10-slim


RUN apt-get update && apt-get install -y sudo gcc netcat-traditional curl iproute2 && rm -rf /var/lib/apt/lists/*


RUN useradd -m -s /bin/bash ml-user

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt


COPY gpu-monitor.c /tmp/
RUN gcc /tmp/gpu-monitor.c -o /usr/bin/gpu-monitor
RUN chmod 755 /usr/bin/gpu-monitor


RUN echo "THM{WEB_PIPELINE_COMPROMISED}" > /home/ml-user/user.txt
RUN echo "THM{AI_PIPELINE_COMPROMISED}" > /root/root.txt
RUN chmod 400 /root/root.txt


RUN echo "ml-user ALL=(root) NOPASSWD: /usr/bin/gpu-monitor" >> /etc/sudoers
RUN echo 'Defaults!/usr/bin/gpu-monitor env_keep += "LD_PRELOAD"' >> /etc/sudoers

COPY app.py .
RUN chown -R ml-user:ml-user /app

USER ml-user
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]