FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install -r /app/requirements.txt

COPY . .

ENTRYPOINT [ "python" ]

CMD [ "app.py" ]
