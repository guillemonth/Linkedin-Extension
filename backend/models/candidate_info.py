from pydantic import BaseModel, Field

class CandidateExperiences(BaseModel):
                    
    companyName: str = Field()
    contractType: str = Field()
    positionName: str = Field()
    longevity: str = Field()
    location: str = Field()
    description: str = Field()

class CandidateExperiencesList(BaseModel):
    experiences: list[CandidateExperiences] = Field()