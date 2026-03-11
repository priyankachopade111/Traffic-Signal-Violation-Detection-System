import cv2
import requests
import time

# Video cha path check kara (static folder madhe asel tar)
cap = cv2.VideoCapture('static/v1.mp4') 

violation_recorded = False

while True:
    ret, frame = cap.read()
    if not ret:
        break

    # Simulation logic: 100 frames nantar entry pathva
    current_frame = cap.get(cv2.CAP_PROP_POS_FRAMES)
    if current_frame > 100 and not violation_recorded:
        data = {
            'owner': 'payal jamdade',
            'plate': 'MH-14-RED-car',
            'type': 'Range Rover',
            'reason': 'Over Speeding',
            'fine': 2000
        }
        try:
            requests.get("http://127.0.0.1:5000/add_violation", params=data)
            print("✅ Success: Data Sent to Dashboard!")
            violation_recorded = True
        except:
            print("❌ Error: Flask Server chalu nahiye!")

    cv2.imshow('AI Monitor', frame)
    if cv2.waitKey(25) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()