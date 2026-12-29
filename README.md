# Quote Generator with History

A Flask web application that fetches random quotes from the DummyJSON Quotes API, displays them on a webpage, and saves quote history in an SQLite database.

## Features

- Fetch random quotes from the DummyJSON API.
- Display quotes and their authors.
- Save quotes in an SQLite database.
- Display the latest 10 unique quotes.
- Prevent duplicate quote entries.
- Handle API failures, invalid responses and timeouts.
- Preserve quote history after restarting the application.
- Support switching between the real API and a local practice API using `QUOTES_API`.

## Technologies Used

- Python
- Flask
- Requests
- SQLite
- HTML
- CSS
- JavaScript

## Project Structure

```text
virtualworks-full-stack-development-task-4/
|
+-- .gitignore
+-- README.md
+-- README.txt
+-- api_notes.md
+-- mock_quotes_api.py
+-- no_duplicates.md
+-- test_plan.md
+-- timeouts_and_errors.md
+-- screenshots/
|   +-- screenshot.png
|   +-- history.png
|
+-- starter/
    +-- .gitignore
    +-- app.py
    +-- requirements.txt
    +-- static/
        +-- index.html
        +-- style.css
        +-- app.js
```

**Note:** `quotes.db` is automatically created inside the starter folder when the application starts. It is excluded from GitHub and does not need to be uploaded.

## Requirements

- Python 3.10 or higher
- Internet connection for the real Quotes API

## Installation and Setup

Open PowerShell inside the `starter` folder.

Create a virtual environment:

```powershell
python -m venv .venv
```

Install dependencies:

```powershell
.venv\Scripts\python -m pip install -r requirements.txt
```

Start the application:

```powershell
.venv\Scripts\python app.py
```

Open in your browser:

http://127.0.0.1:5000

## API Integration

**API:** DummyJSON Random Quotes

**Endpoint:** `https://dummyjson.com/quotes/random`

The application retrieves quote text and author information from the JSON response.

The API timeout is configured to 5 seconds.

The `QUOTES_API` environment variable allows switching to the local practice API without changing application code.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays the quote generator webpage |
| GET | `/api/quote` | Fetches and saves a new quote |
| GET | `/api/history` | Retrieves the latest 10 saved quotes |

## Testing Results

The following tests were completed using the local practice API:

| No. | Test | Result |
|---|---|---|
| 1 | Normal quote generation | Passed |
| 2 | API failure handling | Passed |
| 3 | API timeout handling | Passed |
| 4 | Duplicate quote prevention | Passed |
| 5 | Invalid JSON handling | Passed |
| 6 | Database persistence after restart | Passed |
| 7 | Latest 10 quotes limit | Passed |

**Additional test:** Real DummyJSON API integration — Passed.

## Screenshots

### Main Page

![Quote Generator Main Page](screenshots/screenshot.png)

### Quote History

![Quote Generator History](screenshots/history.png)

## Learning Outcomes

- Connecting a Flask backend to an external API.
- Using Requests with timeout and error handling.
- Storing data using SQLite.
- Creating REST API endpoints.
- Preventing duplicate database records.
- Connecting frontend JavaScript with a Flask backend.
- Testing API failures and application reliability.

## Conclusion

The Quote Generator with History successfully integrates an external quotes API with a Flask backend and SQLite storage. It handles API errors, prevents duplicate entries and maintains quote history across application restarts.

---

**Internship:** VirtualWorks Full Stack Development  
**Task:** Task 4 — Quote Generator with History
