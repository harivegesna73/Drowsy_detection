import cv2
import numpy as np
import time
from tensorflow.keras.models import load_model
from utils.draw_utils import draw_label

# Load trained model
model = load_model('model/best_drowsiness_model.keras')

# Class names (update if needed)
class_names = {0: 'Drowsy', 1: 'Non-Drowsy'}

# Initialize video capture
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Error: Camera not accessible")
    exit()

# Drowsy timer logic
drowsy_start_time = None
drowsy_confirmed = False
THRESHOLD_SECONDS = 3

while True:
    ret, frame = cap.read()
    if not ret:
        print("❌ Frame not received")
        break

    # Preprocess frame
    resized = cv2.resize(frame, (224, 224))
    img_array = np.expand_dims(resized, axis=0) / 255.0

    # Predict
    preds = model.predict(img_array, verbose=0)
    class_id = int(np.argmax(preds[0]))
    label = class_names[class_id]

    current_time = time.time()

    if label == "Drowsy":
        if drowsy_start_time is None:
            drowsy_start_time = current_time
        elif (current_time - drowsy_start_time) >= THRESHOLD_SECONDS:
            drowsy_confirmed = True
    else:
        drowsy_start_time = None
        drowsy_confirmed = False

    # Draw only if confirmed
    status = "Drowsy" if drowsy_confirmed else "Non-Drowsy"
    draw_label(frame, status, box_color=(0, 0, 255) if status == "Drowsy" else (0, 255, 0))

    cv2.imshow("Drowsiness Detection", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
