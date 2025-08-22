import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agno.agent import Agent
from agno.models.google import Gemini

# Initialize FastAPI app
app = FastAPI(title="PolicyBot API", description="API for HR Policy Assistant")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class QueryRequest(BaseModel):
    query: str

# Folder where rules are stored
RULES_FOLDER = "rules"

# Read all rule files and combine
all_rules = []
for filename in os.listdir(RULES_FOLDER):
    if filename.endswith(".txt"):
        path = os.path.join(RULES_FOLDER, filename)
        with open(path, "r", encoding="utf-8") as f:
            rules_text = f.read().strip()
            if rules_text:
                all_rules.append(f"--- {filename} ---\n{rules_text}")

# Final rules text
rules_combined = "\n\n".join(all_rules)

# Create chatbot
bot = Agent(
    model=Gemini(id="gemini-2.0-flash"),
    instructions=f"You are a company HR policy assistant. "
                 f"Answer strictly based on these HR policies:\n\n{rules_combined}",
    show_tool_calls=False,
)

# API endpoints
@app.get("/")
async def root():
    """Root endpoint that returns a welcome message"""
    return {"message": "Welcome to PolicyBot API! Use /query endpoint to interact with the bot."}

@app.post("/query")
async def query_bot(request: QueryRequest):
    """Endpoint to query the PolicyBot"""
    try:
        response = bot.run(request.query)
        return {
            "status": "success",
            "response": response.content
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Command-line interface
def main():
    print("Welcome to PolicyBot (multi-rules edition)!\nType 'quit' or 'exit' to leave.\n")
    while True:
        user_input = input("You: ").strip()
        if user_input.lower() in ["quit", "exit"]:
            print("Goodbye!")
            break

        response = bot.run(user_input)
        print("Bot:", response.content)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
