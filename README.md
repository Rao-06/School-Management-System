# School Management System

A comprehensive web-based School Management System built with HTML, CSS, JavaScript, and Bootstrap 5.

## 🎯 Features

### Admin Dashboard
- **Student Management**: Add, edit, view, and delete student records
- **Teacher Management**: Manage faculty information and assignments
- **Class Management**: Organize classes and room assignments
- **Attendance System**: Track daily student attendance with present/absent/late status
- **Curriculum Manager**: Manage subjects, courses, and credits
- **Reports & Analytics**: Generate attendance reports with filtering options

### Student Portal
- View personal information and enrollment details
- Access subject list and course information
- Check attendance percentage
- View academic performance summary

### Teacher Features
- Access class schedules
- Take attendance
- View assigned classes

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Login with the following credentials:

#### Admin Login
- **Username**: admin
- **Password**: admin123
- **Role**: Admin

#### Teacher Login
- **Username**: teacher
- **Password**: teacher123
- **Role**: Teacher

#### Student Login
- **Username**: Ali Khan (or Sara Ahmed, Umer Farooq)
- **Password**: 1234 (5678 for Sara, 0000 for Umer)
- **Role**: Student

## 📁 Project Structure

```
School Management/
│
├── index.html                    # Login page
├── main.js                       # Login functionality
│
├── dashboard.html                # Admin dashboard
├── dashboard.js                  # Dashboard logic
│
├── students.html                 # Student management
├── students.js                   # Student CRUD operations
│
├── teachers.html                 # Teacher management
├── teachers.js                   # Teacher CRUD operations
│
├── class_management.html         # Class management
├── class_management.js           # Class operations
│
├── Attendance_Mangement.html     # Attendance system
├── Attendance_Mangement.js       # Attendance logic
│
├── Reports.html                  # Reports & analytics
├── Reports.js                    # Report generation
│
├── curriculum.html               # Curriculum manager
│
├── student_dashboard.html        # Student portal
├── student-role.js              # Student dashboard logic
│
└── README.md                    # Project documentation
```

## 💻 Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling and animations
- **JavaScript (ES6)**: Dynamic functionality
- **Bootstrap 5.3**: Responsive design framework
- **Font Awesome 6.4**: Icons
- **Animate.css 4.1**: Animation library

## ✨ Key Features

### Responsive Design
- Fully responsive layout works on desktop, tablet, and mobile devices
- Mobile-optimized navigation and forms
- Touch-friendly interface elements

### User Authentication
- Role-based login system (Admin, Teacher, Student)
- Persistent session with localStorage
- Secure logout functionality

### Modern UI/UX
- Clean and intuitive interface
- Smooth animations and transitions
- Color-coded status indicators
- Interactive hover effects

### Data Management
- Add, edit, view, and delete records
- Search and filter functionality
- Real-time data updates
- Sample data included for testing

## 🎨 Design Features

- **Color Scheme**: Professional blue and purple gradient theme
- **Typography**: Segoe UI font family for readability
- **Icons**: Font Awesome icons for visual clarity
- **Animations**: Smooth entrance and interaction animations
- **Cards**: Shadow-based card design for content organization

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Customization

### Changing Colors
Edit the CSS variables in any HTML file:
```css
:root {
  --primary-color: #4361ee;
  --secondary-color: #3a0ca3;
  --accent-color: #f72585;
  --light-color: #f8f9fa;
  --success-color: #4cc9f0;
}
```

### Adding New Users
Update the users array in `main.js`:
```javascript
const students = [
  {
    name: "Student Name",
    password: "password",
    class: "10th",
    roll: "25",
    subjects: ["Math", "Science"]
  }
];
```

## 📊 Current Features Status

✅ Completed Features:
- Login system with role-based access
- Admin dashboard with statistics
- Student management (CRUD)
- Teacher management (CRUD)
- Class management
- Attendance tracking
- Reports generation
- Student portal
- Curriculum manager
- Responsive design
- Modern UI/UX

## 🔮 Future Enhancements

- Backend integration (Node.js/PHP)
- Database connection (MySQL/MongoDB)
- Email notifications
- PDF report generation
- Advanced analytics dashboard
- Exam management system
- Fee management
- Library management
- Timetable scheduler
- Parent portal

## 🐛 Known Issues

- Data is stored in browser localStorage (clears on cache deletion)
- No actual authentication security (client-side only)
- Limited data validation

## 🤝 Contributing

This is an educational project. Feel free to fork and enhance!

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Created with ❤️ for school administration

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Note**: This is a frontend-only demonstration. For production use, implement proper backend authentication, database integration, and security measures.
