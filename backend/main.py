from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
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

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "error_code": "VALIDATION_ERROR",
            "message": "The data provided does not meet the expected format",
        }
    )