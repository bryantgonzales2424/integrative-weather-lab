# Integrative Weather Lab

Integrative Programming Laboratory Activity 01 using the Open-Meteo REST API.

- **Student:** Arvin Bryant S. Gonzales
- **Section:** LFCA322E019
- **Repository:** `integrative-weather-lab`

## Post-Lab Analysis

- **What worked:** Fetching `current_weather` from Open-Meteo for selected coordinates and rendering temperature and windspeed into `#output`.
- **Error handling:** Checking `response.ok` before parsing JSON and wrapping the request in `try...catch` surfaced a `404` HTTP error cleanly inside `#output` during the invalid-endpoint test.
- **Improvements:** Add a loading state, disable the button while a request is in flight, and validate coordinate inputs.