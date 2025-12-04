import json
from flask import Flask, request, jsonify
from openpyxl import Workbook, load_workbook
import os

# --- Flask Application Setup ---
app = Flask(__name__)
# The name of the Excel file where data will be stored
EXCEL_FILE = 'registration_records.xlsx' 
# Define the order of headers for consistency in the Excel file
EXCEL_HEADERS = [
    'Full Name', 'Mobile Number', 'Email', 'Password (SECURITY ALERT: HASH IN PRODUCTION!)', 
    'State/UT', 'City', 'Degree Program', 'Specialization'
]

# --- Excel Utility Function ---

def save_to_excel(data):
    """
    Handles saving the registration data dictionary to the Excel file.
    
    Args:
        data (dict): Dictionary containing registration details.
        
    Returns:
        bool: True if save was successful, False otherwise.
    """
    try:
        # Check if the file exists
        file_exists = os.path.exists(EXCEL_FILE)
        
        if file_exists:
            # Load existing workbook and get the active sheet
            workbook = load_workbook(EXCEL_FILE)
            sheet = workbook.active
            
            # Basic check to ensure headers match expected structure
            if [cell.value for cell in sheet[1]] != EXCEL_HEADERS:
                print("WARNING: Existing Excel file headers do not match expected structure.")

        else:
            # Create a new workbook and define headers if the file does not exist
            workbook = Workbook()
            sheet = workbook.active
            sheet.title = "Registrations" # Set a meaningful sheet title
            
            # Append headers
            sheet.append(EXCEL_HEADERS)

        # Prepare the new row of data based on the defined header order
        row_data = [
            data.get('fullName', ''),
            data.get('mobile', ''),
            data.get('email', ''),
            data.get('password', ''),
            data.get('state', ''),
            data.get('city', ''),
            data.get('degree', ''),
            data.get('specialization', '')
        ]
        
        # Append the row and save the file
        sheet.append(row_data)
        workbook.save(EXCEL_FILE)
        print(f"SUCCESS: Data saved to {EXCEL_FILE}")
        return True
    except Exception as e:
        print(f"CRITICAL ERROR: Failed to save data to Excel: {e}")
        return False


# --- Flask Endpoint ---

@app.route('/save_registration', methods=['POST'])
def save_registration():
    """
    Endpoint that receives the JSON data from the frontend registration form.
    """
    # 1. Check if the request body is valid JSON
    if not request.is_json:
        return jsonify({
            "status": "error", 
            "message": "Invalid request format. Content-Type must be application/json."
        }), 400

    try:
        data = request.get_json()
        print(f"Received data: {data}")

        # 2. Validate essential fields (e.g., mobile number)
        if not data.get('mobile') or len(str(data.get('mobile'))) < 10:
             return jsonify({
                "status": "error", 
                "message": "Validation failed: Mobile number is required and must be valid."
            }), 400
        
        # 3. Save data to Excel
        if save_to_excel(data):
            # Send success response
            return jsonify({
                "status": "success", 
                "message": "Registration data saved successfully."
            }), 200
        else:
            # Send server error response if Excel save failed
            return jsonify({
                "status": "error", 
                "message": "Internal server error saving to file. Check server logs."
            }), 500

    except Exception as e:
        # Catch unexpected errors during processing
        print(f"UNEXPECTED ERROR in /save_registration: {e}")
        return jsonify({
            "status": "error", 
            "message": "An unexpected error occurred on the server."
        }), 500


# --- Server Initialization ---

if __name__ == '__main__':
    # Run the server. You can access it on http://127.0.0.1:5000/
    print("Starting Flask server...")
    # Setting debug=True automatically reloads the server on code changes
    # and provides helpful error messages.
    app.run(debug=True)