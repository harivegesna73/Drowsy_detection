# Drowsy Detection System

A real-time drowsiness detection system using computer vision and machine learning to monitor driver alertness and prevent accidents caused by fatigue.

## Features

- **Real-time drowsiness detection** using computer vision
- **Flask web application** with live video streaming
- **Machine learning model** trained to detect drowsy vs non-drowsy states
- **Alert system** with audio warnings
- **Emergency contacts** functionality
- **Rest stops locator** for finding nearby places to rest

## Technology Stack

- **Backend**: Python, Flask
- **Machine Learning**: TensorFlow/Keras
- **Computer Vision**: OpenCV
- **Frontend**: HTML, CSS, JavaScript
- **Model**: Custom trained drowsiness detection model

## Project Structure

```
├── app.py                          # Main Flask application
├── camera.py                       # Camera handling utilities
├── main.py                         # Alternative entry point
├── model/
│   └── best_drowsiness_model.keras # Trained ML model
├── static/
│   ├── app.js                      # Frontend JavaScript
│   ├── style.css                   # Styling
│   ├── sounds/                     # Alert sound files
│   └── videos/                     # Background videos/GIFs
├── templates/
│   ├── index1.html                 # Main interface
│   ├── alert.html                  # Alert page
│   ├── emergency.html              # Emergency contacts
│   └── reststops.html              # Rest stops locator
└── utils/
    └── draw_utils.py               # Drawing utilities for annotations

```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/harivegesna73/Drowsy_detection.git
cd Drowsy_detection
```

2. Install required dependencies:
```bash
pip install flask opencv-python tensorflow numpy
```

3. **Add the trained model file**:
   - Place your trained drowsiness detection model file as `model/best_drowsiness_model.keras`
   - See `model/README.md` for model specifications and requirements

4. Run the application:
```bash
python app.py
```

5. Open your browser and navigate to `http://localhost:5000`

## Usage

1. **Start the application** by running `python app.py`
2. **Access the web interface** at `http://localhost:5000`
3. **Start the camera** using the interface
4. The system will **monitor for drowsiness** in real-time
5. **Alerts will trigger** if drowsiness is detected for more than 3 seconds
6. Use the **emergency contacts** and **rest stops** features as needed

## How It Works

1. **Video Capture**: The system captures live video from your webcam
2. **Frame Processing**: Each frame is processed and resized for the ML model
3. **Prediction**: The trained model predicts whether the person appears drowsy
4. **Threshold Detection**: Drowsiness must be detected for 3+ consecutive seconds
5. **Alert System**: Visual and audio alerts are triggered when drowsiness is confirmed

## Model Details

- **Input**: 224x224 RGB images
- **Architecture**: Custom CNN trained for binary classification
- **Classes**: Drowsy vs Non-Drowsy
- **Performance**: Optimized for real-time inference

## API Endpoints

- `GET /` - Main interface
- `POST /start_camera` - Start video capture
- `POST /stop_camera` - Stop video capture
- `GET /video_feed` - Live video stream
- `GET /current_prediction` - Current drowsiness status
- `GET /emergency` - Emergency contacts page
- `GET /reststops` - Rest stops locator

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Safety Notice

This system is designed as an assistive technology and should not be relied upon as the sole method for preventing drowsy driving. Always prioritize proper rest and safe driving practices.