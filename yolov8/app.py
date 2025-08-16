from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
import cv2
import numpy as np
import os
from ultralytics import YOLO
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware  # Allow frontend requests

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],   # Change this to your frontend URL for security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load YOLO model
model = YOLO("weights/best.pt")

# Create output folder for results
output_folder = "images"
os.makedirs(output_folder, exist_ok=True)

# Serve images statically
app.mount("/images", StaticFiles(directory="images"), name="images")

@app.post("/detect/")
async def detect_waste(file: UploadFile = File(...)):
    try:
        # Read and decode image
        image_bytes = await file.read()
        image_np = np.frombuffer(image_bytes, dtype=np.uint8)
        image = cv2.imdecode(image_np, cv2.IMREAD_COLOR)

        if image is None:
            return JSONResponse(status_code=400, content={"error": "Invalid image file."})

        # Run YOLO model prediction
        res = model.predict(image, conf=0.6)
        names = model.names

        # Extract detected items
        detected_items = {names[int(c)] for result in res for c in result.boxes.cls}

        # Define complete classification mapping
        RECYCLABLE = [
            'cardboard_box', 'can', 'plastic_bottle_cap', 'plastic_bottle',
            'reuseable_paper', 'metal_can', 'paper', 'paper_cup', 'paper_plate'
        ]
        
        NON_RECYCLABLE = [
            'plastic_bag', 'scrap_paper', 'stick', 'plastic_cup', 
            'snack_bag', 'plastic_box', 'straw', 'plastic_cup_lid',
            'scrap_plastic', 'cardboard_bowl', 'plastic_cultery', 'food_waste'
        ]
        
        HAZARDOUS = [
            'battery', 'chemical_spray_can', 'chemical_plastic_bottle',
            'chemical_plastic_gallon', 'light_bulb', 'paint_bucket'
        ]

        # Classify detected waste properly
        recyclable = []
        non_recyclable = []
        hazardous = []

        for item in detected_items:
            item_lower = item.lower()  # Case insensitive comparison
            if item_lower in [x.lower() for x in RECYCLABLE]:
                recyclable.append(item)
            elif item_lower in [x.lower() for x in NON_RECYCLABLE]:
                non_recyclable.append(item)
            elif item_lower in [x.lower() for x in HAZARDOUS]:
                hazardous.append(item)
            else:
                # Unknown items default to non-recyclable instead of hazardous
                non_recyclable.append(item)

        # Save result image
        result_image = res[0].plot()
        output_filename = f"result_{file.filename}"
        output_path = os.path.join(output_folder, output_filename)
        cv2.imwrite(output_path, result_image)

        return JSONResponse(status_code=200, content={
            "detected_items": list(detected_items),
            "recyclable": recyclable,
            "non_recyclable": non_recyclable,
            "hazardous": hazardous,
            "message": "Image processed successfully",
            "saved_image": f"/images/{output_filename}"
        })

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})
    
    
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
