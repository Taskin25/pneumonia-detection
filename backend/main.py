from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
from PIL import Image
import io

app = FastAPI()

# React'ın bağlanabilmesi için CORS ayarı
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modeli yükle
model = tf.keras.models.load_model("en_iyi_model.keras")

@app.get("/")
def root():
    return {"durum": "API çalışıyor"}

@app.post("/tahmin")
async def tahmin(dosya: UploadFile = File(...)):
    # Görseli oku ve hazırla
    icerik = await dosya.read()
    gorsel = Image.open(io.BytesIO(icerik)).convert("RGB")
    gorsel = gorsel.resize((150, 150))

    dizi = np.array(gorsel) / 255.0
    dizi = np.expand_dims(dizi, axis=0)

    # Tahmin yap
    sonuc = model.predict(dizi)[0][0]

    if sonuc > 0.5:
        etiket = "PNÖMONİ"
        guven = float(sonuc)
    else:
        etiket = "SAĞLIKLI"
        guven = float(1 - sonuc)

    return {
        "teshis": etiket,
        "guven": round(guven * 100, 2)
    }