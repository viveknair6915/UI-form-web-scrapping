import json
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from bs4 import BeautifulSoup

# URL for Udyam registration
UDYAM_URL = "https://udyamregistration.gov.in/UdyamRegistration.aspx"

# Setup Selenium
options = Options()
options.add_argument('--headless')
driver = webdriver.Chrome(options=options)
driver.get(UDYAM_URL)
time.sleep(3)  # Wait for page to load

soup = BeautifulSoup(driver.page_source, 'html.parser')

# Example: Scrape Step 1 fields (Aadhaar, Name, Validate button, etc.)
form_schema = {"steps": []}

# Step 1: Aadhaar
step1 = {"step": 1, "fields": []}
for field in soup.select('input, select, button'):
    label = field.get('aria-label') or field.get('placeholder') or field.get('id')
    field_type = field.name
    name = field.get('name') or field.get('id')
    if name:
        step1["fields"].append({
            "label": label,
            "type": field_type,
            "name": name,
            "required": field.has_attr('required'),
            "validation": None  # Add regex or rules if found
        })
form_schema["steps"].append(step1)

# TODO: Scrape Step 2 (PAN) after OTP step is completed (requires manual intervention or advanced scripting)

with open('udyam_form_schema.json', 'w', encoding='utf-8') as f:
    json.dump(form_schema, f, indent=2)

driver.quit()
print("Scraping complete. Schema saved to udyam_form_schema.json.")
