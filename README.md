# Student Registration & Management System

A simple, lightweight web application for registering and managing student records. Built with plain **HTML, CSS, and JavaScript**, with data stored in the browser using `localStorage`, so no backend or database is required.

## Features

- **Register students** with name, register number, email, department, gender, and course
- **View all students** in a clean, styled table
- **Edit** existing student details
- **Delete** student records
- **Search** students by register number (case-insensitive, partial match)
- **Live student count** showing the total number of registered students
- **Persistent data**: records remain after refreshing or closing the browser
- **Form validation** using built-in HTML5 `required` and `email` checks

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and form |
| CSS3 | Styling and layout |
| JavaScript (ES6) | Logic, DOM manipulation, CRUD operations |
| localStorage | Client-side data storage |

## Project Structure

```
student-registration/
├── index.html    # Page markup (form + students table)
├── style.css     # Styling
├── script.js     # Application logic
└── README.md     # Project documentation
```

## Getting Started

### Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   ```
2. Open the project folder:
   ```bash
   cd <your-repo-name>
   ```
3. Open `index.html` in any modern web browser (double-click it, or use an extension such as VS Code Live Server).

No installation or build step needed.

## How to Use

1. **Add a student**: Fill in all fields and click **Register**.
2. **Search**: Type a register number in the search box and click **Search**. Click **Clear Search** to show all students again.
3. **Edit**: Click **Edit** on a row. The details load into the form. Change them and click **Register** to save.
4. **Delete**: Click **Delete** on a row to remove that student.

## How It Works

- Student records are stored as an array of objects in `localStorage` under the key `students`.
- Each record has the shape:
  ```json
  {
    "name": "John Doe",
    "register": "21CS001",
    "email": "john@example.com",
    "department": "Computer Science",
    "gender": "Male",
    "course": "Python"
  }
  ```
- The table is re-rendered from this array after every add, edit, delete, or search.

## Known Limitations

- Data is stored only in the current browser; clearing browser data removes all records.
- Duplicate register numbers are not currently prevented.
- Gender options are limited to Male and Female.

## Future Improvements

- Prevent duplicate register numbers
- Search by name, department, or course
- Sort and filter the table
- Export data to CSV
- Backend and database integration (Node.js / MongoDB or Firebase)
- Confirmation prompt before deleting a record

## Contributing

Contributions are welcome! Fork the repository, create a feature branch, and open a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Your Name**
GitHub: [@your-username](https://github.com/your-username)
