FROM python:3.11
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .

# Copiar script para esperar a MySQL
COPY wait-for-it.sh /wait-for-it.sh
RUN chmod +x /wait-for-it.sh

EXPOSE 5000

# Comando para esperar a que MySQL esté listo y luego iniciar Flask
CMD ["/wait-for-it.sh", "db:3306", "--", "python", "main.py"]
