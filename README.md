# Construction Visualization Dashboard

A visualization tool built to track and display active construction projects. This dashboard provides a clear overview of project statuses, budgets, and client data in real-time.

## Features

* **Project Visualization:** Monitor active projects through a visual list view.
* **Status Tracking:** Real-time updates on project stages (New, In Progress, Completed).
* **Data Overview:** Instant visibility into key metrics like total budget and active site counts.

## Tech Stack

* **Frontend:** React, Tailwind CSS, TanStack Query
* **Backend:** Django, Django REST Framework
* **Database:** SQLite

## Setup

1.  **Backend:**
    ```bash
    pipenv install && pipenv shell
    python manage.py runserver
    ```

2.  **Frontend:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
