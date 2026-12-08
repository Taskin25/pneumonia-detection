\# Zatürre Tespit Sistemi



Göğüs röntgeni görüntülerinden zatürre tespiti yapan, derin öğrenme tabanlı bir web uygulamasıdır. Kullanıcı bir röntgen görüntüsü yükler, model görüntüyü analiz ederek sonucu gösterir.



\## Özellikler

\- MobileNetV2 ile transfer öğrenme

\- Aşırı öğrenme ve sınıf dengesizliği problemlerine yönelik çözümler

\- \[Backend: FastAPI / Flask] ile geliştirilmiş model servisi

\- React ile geliştirilmiş web arayüzü



\## Kullanılan Teknolojiler

Python, \[TensorFlow / Keras], \[FastAPI / Flask], React, JavaScript



\## Proje Yapısı

\- `backend/` : Model servisi ve eğitilmiş model (`en\_iyi\_model.keras`)

\- `frontend/` : React arayüzü



\## Veri Seti

Kaggle: Chest X-Ray Images (Pneumonia) - \[veri seti linki]



\## Sonuçlar

Doğruluk: %XX · Recall: %XX · Precision: %XX



\## Kurulum



\### Backend

cd backend

pip install -r requirements.txt

\[python main.py / uvicorn main:app --reload]



\### Frontend

cd frontend

npm install

npm start



\## Uyarı

Bu proje eğitim amaçlıdır, tıbbi teşhis aracı değildir.

