# Scraper

This folder contains the Python web scraper for extracting form fields, validation rules, and UI structure from the Udyam registration portal.

## Tech Stack
- Python 3.10+
- BeautifulSoup
- Selenium (for dynamic content)

## Output
- `udyam_form_schema.json`: JSON schema of the first two steps of the Udyam registration form.

## Usage
1. Install dependencies: `pip install -r requirements.txt`
2. Run the scraper: `python scraper.py`
3. The output JSON will be used by the frontend for dynamic form rendering.
