import uvicorn
import os
import sys

# Ensure backend directory is in python path
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))
    is_prod = os.getenv("ENVIRONMENT", "development").lower() == "production"
    reload = os.getenv("RELOAD", "false" if is_prod else "true").lower() == "true"

    print(f"Starting AgriTwin AI FastAPI Backend on http://{host}:{port} ...")
    print(f"API Documentation available at: http://{host}:{port}/docs")
    uvicorn.run("app.main:app", host=host, port=port, reload=reload)

