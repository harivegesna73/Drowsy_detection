# Model File

This directory should contain the trained drowsiness detection model file: `best_drowsiness_model.keras`

## Model Requirements

- **File name**: `best_drowsiness_model.keras`
- **Input shape**: (224, 224, 3) - RGB images
- **Output**: Binary classification (Drowsy vs Non-Drowsy)
- **Framework**: TensorFlow/Keras

## Download Instructions

Due to GitHub's file size limitations, the trained model file is not included in this repository.

To use this application:

1. Train your own model using the drowsiness detection dataset
2. Save the model as `best_drowsiness_model.keras` in this directory
3. Ensure the model follows the input/output specifications above

## Model Architecture Notes

The model should be trained to:
- Accept 224x224 RGB images as input
- Output probabilities for 2 classes: {0: 'Drowsy', 1: 'Non-Drowsy'}
- Be optimized for real-time inference

## Alternative

If you have a different model format or name, update the model loading path in `app.py`:

```python
model = load_model('model/your_model_name.keras')
```