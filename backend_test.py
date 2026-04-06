import requests
import sys
from datetime import datetime
import json

class DrivingSchoolAPITester:
    def __init__(self, base_url="https://festive-euclid-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2)}")
                except:
                    print(f"Response: {response.text}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")

            self.test_results.append({
                "name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_text": response.text[:500] if response.text else ""
            })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e)
            })
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        success, response = self.run_test(
            "API Root",
            "GET",
            "",
            200
        )
        return success

    def test_create_contact(self):
        """Test contact form submission"""
        test_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "902-555-0123",
            "message": "This is a test message for the driving school contact form."
        }
        
        success, response = self.run_test(
            "Create Contact Message",
            "POST",
            "contact",
            200,
            data=test_data
        )
        
        if success and response:
            # Verify response contains expected fields
            required_fields = ["id", "name", "email", "message", "created_at"]
            for field in required_fields:
                if field not in response:
                    print(f"❌ Missing field in response: {field}")
                    return False, None
            return True, response.get("id")
        return False, None

    def test_get_contacts(self):
        """Test retrieving contact messages"""
        success, response = self.run_test(
            "Get Contact Messages",
            "GET",
            "contact",
            200
        )
        
        if success:
            if isinstance(response, list):
                print(f"📊 Found {len(response)} contact messages")
                return True
            else:
                print("❌ Response is not a list")
                return False
        return False

def main():
    print("🚗 Starting Nonstop Driving School API Tests")
    print("=" * 50)
    
    # Setup
    tester = DrivingSchoolAPITester()
    
    # Test API root
    if not tester.test_api_root():
        print("❌ API root test failed, but continuing with other tests...")
    
    # Test contact form creation
    contact_success, contact_id = tester.test_create_contact()
    if not contact_success:
        print("❌ Contact creation failed")
    
    # Test getting contacts
    if not tester.test_get_contacts():
        print("❌ Get contacts failed")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️  Some tests failed")
        print("\nFailed tests:")
        for result in tester.test_results:
            if not result["success"]:
                error_msg = result.get('error', f'Status {result["actual_status"]}')
                print(f"- {result['name']}: {error_msg}")
        return 1

if __name__ == "__main__":
    sys.exit(main())