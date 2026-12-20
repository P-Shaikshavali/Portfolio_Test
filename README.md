# Alex Morgan Portfolio

A responsive, single page portfolio built with React and Vite, with a small FastAPI backend serving profile and project content and accepting contact form submissions.

## Requirements

- Python 3.10+
- Node.js 20+

## Run locally

Start the API in one terminal:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

Start the React app in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). FastAPI's interactive API docs are at `http://localhost:8000/docs`.

## Run with Docker

Build and start the combined frontend and API image:

```sh
docker build -t alex-morgan-portfolio .
docker run --rm -p 8000:8000 alex-morgan-portfolio
```

Open `http://localhost:8000`. The API docs are at `http://localhost:8000/docs`.

## Customize

Edit the sample profile and project data in `backend/main.py`. Replace the example social and project links, and update the name and contact email. The contact endpoint validates submissions and returns an acknowledgement; connect it to an email provider or database to deliver and store messages.
