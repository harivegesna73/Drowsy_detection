import cv2

def draw_label(image, text, box_color=(0, 255, 0), font_scale=0.7, thickness=2):
    """
    Draws a label with text on the given image.
    """
    font = cv2.FONT_HERSHEY_SIMPLEX
    text_size = cv2.getTextSize(text, font, font_scale, thickness)[0]
    text_x = 10
    text_y = 30
    cv2.rectangle(image, (text_x - 5, text_y - 25), (text_x + text_size[0] + 5, text_y + 5), box_color, -1)
    cv2.putText(image, text, (text_x, text_y), font, font_scale, (255, 255, 255), thickness)