from flask import Flask, render_template, Response, request, jsonify
import cv2
import numpy as np
import time
from tensorflow.keras.models import load_model
from utils.draw_utils import draw_label

app = Flask(__name__)

# Load trained model
model = load_model('model/best_drowsiness_model.keras')

# Class names
class_names = {0: 'Drowsy', 1: 'Non-Drowsy'}

# Drowsy timer logic
drowsy_start_time = None
drowsy_confirmed = False
THRESHOLD_SECONDS = 3

# Video capture
cap = None

# Current prediction status
current_prediction = "Non-Drowsy"

def generate_frames():
    global cap, drowsy_start_time, drowsy_confirmed, current_prediction
    frame_skip = 2  # Process every 2nd frame to reduce lag
    frame_count = 0

    while cap and cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1
        if frame_count % frame_skip != 0:
            # Skip this frame to reduce processing load
            continue

        # Resize frame for faster processing
        resized = cv2.resize(frame, (224, 224))
        img_array = np.expand_dims(resized, axis=0) / 255.0

        # Predict
        preds = model.predict(img_array, verbose=0)
        class_id = int(np.argmax(preds[0]))
        label = class_names[class_id]

        current_time = time.time()

        # Drowsiness detection logic
        if label == "Drowsy":
            if drowsy_start_time is None:
                drowsy_start_time = current_time  # Start the timer
            elif (current_time - drowsy_start_time) >= THRESHOLD_SECONDS:
                drowsy_confirmed = True  # Confirm drowsiness after 3 seconds
        else:
            drowsy_start_time = None  # Reset the timer
            drowsy_confirmed = False  # Reset drowsiness confirmation

        # Update current prediction
        current_prediction = "Drowsy" if drowsy_confirmed else "Non-Drowsy"

        # Draw only if confirmed
        draw_label(frame, current_prediction, box_color=(0, 0, 255) if current_prediction == "Drowsy" else (0, 255, 0))

        # Encode frame for streaming
        _, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 70])  # Reduce JPEG quality to 70
        frame = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/')
def index():
    return render_template('index1.html')

@app.route('/emergency')
def emergency():
    return render_template('emergency.html')

@app.route('/reststops')
def reststops():
    return render_template('reststops.html')

@app.route('/test-alert')
def test_alert():
    return render_template('alert.html')

@app.route('/start_camera', methods=['POST'])
def start_camera():
    global cap
    if cap is None or not cap.isOpened():
        cap = cv2.VideoCapture(0)
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)  # Set width to 640 pixels
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)  # Set height to 480 pixels
        if not cap.isOpened():
            return jsonify({"status": "error", "message": "Failed to access the camera"}), 500
    return jsonify({"status": "success", "message": "Camera started"})

@app.route('/stop_camera', methods=['POST'])
def stop_camera():
    global cap
    if cap and cap.isOpened():
        cap.release()
        return jsonify({"status": "success", "message": "Camera stopped"})
    return jsonify({"status": "error", "message": "Camera is not running"}), 400

@app.route('/video_feed')
def video_feed():
    global cap
    if cap is None or not cap.isOpened():
        return jsonify({"status": "error", "message": "Camera is not running"}), 400
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/current_prediction')
def current_prediction_route():
    global current_prediction
    return jsonify({"prediction": current_prediction})

if __name__ == '__main__':
    app.run(debug=True)