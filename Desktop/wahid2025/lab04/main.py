from fastapi import FastAPI, Depends, HTTPException, Header
import ollama
import os
from dotenv import load_dotenv

app = FastAPI()

# Chargement des variables d'environnement
load_dotenv()
API_KEYS = {os.getenv("API_KEY")}

# Dépendance pour vérifier la clé API
def verify_api_key(x_api_key: str = Header(None)):
    if x_api_key not in API_KEYS:
        raise HTTPException(status_code=401, detail="Clé API invalide")
    return x_api_key

@app.get("/")
def read_root():
    return {"message": "Bienvenue sur l'API LLM"}

@app.post("/generate")
def generate(prompt: str, api_key: str = Depends(verify_api_key)):
    try:
        response = ollama.chat(model="mistral", messages=[{"role": "user", "content": prompt}])
        return {"response": response["message"]["content"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lors de la génération: {str(e)}")