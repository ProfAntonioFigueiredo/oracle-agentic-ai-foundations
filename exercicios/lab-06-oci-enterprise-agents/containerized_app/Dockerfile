# Lab 06 — "Package" da Lição 26: containeriza o agente como um serviço HTTP.
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

# A OCI Generative AI Application injeta a porta via variável de ambiente
# PORT em produção real — 8000 é só o default pra rodar localmente.
ENV PORT=8000
EXPOSE 8000

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT}"]
