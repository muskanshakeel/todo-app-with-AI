# Hugging Face Spaces Deployment Guide

## 1. Prerequisites
- Docker installed locally (if verifying locally)
- A Hugging Face account
- A new Space created (Select "Docker" as the SDK)

## 2. Dockerfile Configuration (Already Created)
The `Dockerfile` is configured for:
- Python 3.11
- Non-root user (ID 1000)
- Port 7860
- Application entry point: `app.main:app`

## 3. Local Verification

To verify the Docker container works locally before deploying:

### Build the Image
```bash
docker build -t todo-backend .
```

### Run the Container
```bash
# Note: You need to pass your .env variables. 
# It's safest to pass them explicitly or use --env-file if you have a clean .env
docker run -p 7860:7860 --env-file .env todo-backend
```

Server should start at `http://localhost:7860`.

## 4. Deploying to Hugging Face

1.  **Create Space**: Go to Hugging Face -> New Space -> Name it -> Select **Docker** SDK -> Public/Private.
2.  **Upload Files**: Upload the entire content of the `backend/` folder to the root of your Space's repository.
    *   *Important*: Do NOT upload your `.env` file!
3.  **Set Secrets**:
    *   Go to your Space's **Settings** -> **Variables and secrets**.
    *   Add the following secrets (Secret Name = Value):
        *   `DATABASE_URL` = (Your Neon DB URL)
        *   `OPENAI_API_KEY` = (Your Gemini/OpenAI Key)
        *   `OPENAI_API_BASE` = `https://generativelanguage.googleapis.com/v1beta/openai/`
        *   `LLM_MODEL` = `gemini-1.5-flash`
        *   `SECRET_KEY` = (Your random secret)
        *   `CORS_ORIGINS` = `https://huggingface.co/spaces/(your-username)/(your-space-name),http://localhost:3000`
4.  **Factory Reboot**: If changes don't apply, use "Factory Reboot" in Settings.

## 5. Frontend Update
After your backend is live on Hugging Face (e.g., `https://huggingface.co/spaces/user/todo-backend`), update your Frontend's `.env.local`:
```
NEXT_PUBLIC_API_URL=https://(your-space-direct-url).hf.space
```
*Note: Hugging Face Spaces often have a "Direct URL" available in the Embed options that is better for API calls.*
