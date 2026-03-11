from flask import Flask, render_template, request, jsonify # Ithe 'request' ani 'jsonify' add kele aahe
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# 1. Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///traffic.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# 2. Database Model
class Violation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    owner = db.Column(db.String(100))
    plate_no = db.Column(db.String(20))
    v_type = db.Column(db.String(50))
    activity_logs = db.Column(db.Text)
    vehicle = db.Column(db.String(50))
    reason = db.Column(db.String(200))
    fine = db.Column(db.Integer)

# 3. Database Function (Data save karnyathi)
def add_violation_dynamic(owner_name, plate, vtype, vehicle_name, cause, fine_amt):
    with app.app_context():
        new_record = Violation(
            owner=owner_name,
            plate_no=plate,
            v_type=vtype,
            vehicle=vehicle_name,
            reason=cause,
            fine=fine_amt,
            activity_logs=f"Violation detected for {plate} at Main Junction"
        )
        db.session.add(new_record)
        db.session.commit()
        print(f"--- Dynamic Data Saved: {plate} ---")

# 4. Routes (Ithe tumcha navin code taka)

@app.route('/')
def index():
    violations = Violation.query.all()
    v_count = Violation.query.count()
    return render_template('index.html', violations=violations, count=v_count)

# --- TUMCHA NAVIN CODE ITHE AAHE ---
@app.route('/add_violation', methods=['POST', 'GET'])
def add_violation():
    owner = request.args.get('owner', 'Unknown')
    plate = request.args.get('plate', 'MH-00-XX-0000')
    vtype = request.args.get('type', 'Vehicle')
    reason = request.args.get('reason', 'General')
    fine = request.args.get('fine', 500)

    add_violation_dynamic(owner, plate, vtype, "Model-X", reason, int(fine))
    return jsonify({"status": "success", "message": f"Violation recorded for {plate}"})

# 5. App Initialization
if __name__ == '__main__':
    with app.app_context():
        db.create_all() 
        if Violation.query.count() == 0:
            add_violation_dynamic("Rahul Patil", "MH-12-RP-2026", "Car", "Swift", "Red Light Jump", 500)

    app.run(debug=True)