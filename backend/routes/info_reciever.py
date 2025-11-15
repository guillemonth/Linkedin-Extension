from fastapi import APIRouter
from fastapi.responses import JSONResponse
from models.candidate_info import CandidateExperiencesList
router = APIRouter()

@router.post("/candidate-info")
async def receive_candidate_info(candidateExperiences: CandidateExperiencesList):
    print(f"info recibida => {candidateExperiences}")
    return JSONResponse(content={"status": "info received"})