# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.responses import JSONResponse
# from fastapi.middleware.cors import CORSMiddleware
# import numpy as np
# import torch
# import cv2
# from PIL import Image
# import io
# import base64
# import traceback

# from segment_anything import SamPredictor, sam_model_registry

# app = FastAPI()

# # Allow frontend to connect
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# print("🔁 Initializing SAM model...")

# try:
#     sam = sam_model_registry["vit_h"](checkpoint="models/sam_vit_h_4b8939.pth")
#     sam.to(device="cpu")
#     predictor = SamPredictor(sam)
#     print("✅ SAM model loaded successfully.")
# except Exception as e:
#     print("❌ Failed to load SAM model:", str(e))
#     traceback.print_exc()

# @app.post("/segment")
# async def segment_image(
#     file: UploadFile = File(...),
#     x: int = Form(...),
#     y: int = Form(...)
# ):
#     try:
#         print("\n📥 New segmentation request received.")
#         print(f"➡️ Click coordinates received: (x={x}, y={y})")
#         print(f"📁 File received: {file.filename}")

#         # Read image
#         contents = await file.read()
#         print("📦 File read into memory. Size:", len(contents), "bytes")

#         image = Image.open(io.BytesIO(contents)).convert("RGB")
#         image_np = np.array(image)
#         print(f"🖼️ Image loaded: shape={image_np.shape}, dtype={image_np.dtype}")

#         # Run SAM
#         print("🔍 Running SAM segmentation...")
#         predictor.set_image(image_np)

#         input_point = np.array([[x, y]])
#         input_label = np.array([1])

#         masks, scores, _ = predictor.predict(
#             point_coords=input_point,
#             point_labels=input_label,
#             multimask_output=False
#         )

#         mask = masks[0].astype(np.uint8) * 255
#         print(f"✅ Segmentation complete. Mask shape: {mask.shape}")

#         # Encode as base64
#         _, buffer = cv2.imencode(".png", mask)
#         mask_bytes = buffer.tobytes()
#         print(f"💾 Mask encoded. Bytes size: {len(mask_bytes)}")

#         mask_base64 = base64.b64encode(mask_bytes).decode("utf-8")
#         print("📤 Sending base64-encoded mask back to client.")

#         return JSONResponse(content={
#             "success": True,
#             "mask": mask_base64,
#         })

#     except Exception as e:
#         print("❌ Exception occurred during segmentation:", str(e))
#         traceback.print_exc()
#         return JSONResponse(status_code=500, content={"error": str(e)})

from fastapi import FastAPI, UploadFile, File, Form
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import torch
import cv2
from PIL import Image
import io
import base64
import traceback

from segment_anything import SamPredictor, sam_model_registry

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

print("🔁 Initializing SAM model...")

try:
    sam = sam_model_registry["vit_h"](checkpoint="models/sam_vit_h_4b8939.pth")
    sam.to(device="cpu")
    predictor = SamPredictor(sam)
    print("✅ SAM model loaded successfully.")
except Exception as e:
    print("❌ Failed to load SAM model:", str(e))
    traceback.print_exc()

@app.post("/segment")
async def segment_image(
    file: UploadFile = File(...),
    x1: int = Form(...),
    y1: int = Form(...),
    x2: int = Form(...),
    y2: int = Form(...)
):
    try:
        print("\n📥 New segmentation request received.")
        print(f"➡️ Bounding box coordinates received: (x1={x1}, y1={y1}, x2={x2}, y2={y2})")
        print(f"📁 File received: {file.filename}")

        # Read image
        contents = await file.read()
        print("📦 File read into memory. Size:", len(contents), "bytes")

        image = Image.open(io.BytesIO(contents)).convert("RGB")
        image_np = np.array(image)
        print(f"🖼️ Image loaded: shape={image_np.shape}, dtype={image_np.dtype}")

        # Run SAM
        print("🔍 Running SAM segmentation...")
        predictor.set_image(image_np)

        # Use the bounding box for prediction
        input_box = np.array([x1, y1, x2, y2])

        masks, scores, _ = predictor.predict(
            point_coords=None,
            point_labels=None,
            box=input_box,
            multimask_output=False
        )

        mask = masks[0].astype(np.uint8) * 255
        print(f"✅ Segmentation complete. Mask shape: {mask.shape}")

        # Encode as base64
        _, buffer = cv2.imencode(".png", mask)
        mask_bytes = buffer.tobytes()
        print(f"💾 Mask encoded. Bytes size: {len(mask_bytes)}")

        mask_base64 = base64.b64encode(mask_bytes).decode("utf-8")
        print("📤 Sending base64-encoded mask back to client.")

        return JSONResponse(content={
            "success": True,
            "mask": mask_base64,
        })

    except Exception as e:
        print("❌ Exception occurred during segmentation:", str(e))
        traceback.print_exc()
        return JSONResponse(status_code=500, content={"error": str(e)})
