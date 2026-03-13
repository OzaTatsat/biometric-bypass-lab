FROM python:3.10-slim


RUN apt-get update && apt-get install -y imagemagick netcat-traditional curl iproute2 && rm -rf /var/lib/apt/lists/*


RUN useradd -m -s /bin/bash www-data || true

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .
RUN mkdir uploads processed
RUN chown -R www-data:www-data /app

USER www-data

EXPOSE 5000
CMD ["flask", "run", "--host=0.0.0.0", "--port=5000"]