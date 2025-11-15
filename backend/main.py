from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from routes.info_reciever import router as info_router

app = FastAPI()
app.include_router(info_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://www.linkedin.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return JSONResponse(content={"message": "Hello, World!"})