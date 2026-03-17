# CampusNotes - Share & Download Study Notes

A modern web application for students to share and download study notes with Firebase backend.

## Features

### 🎓 Core Features
- **User Authentication**: Secure signup/login system with email/password
- **Profile Management**: Users can create profiles with name, email, course, and college
- **Notes Upload**: Upload PDF notes with metadata (title, course, subject, description)
- **Browse & Search**: Browse notes by course/subject with advanced search functionality
- **Download System**: Secure file storage with download links and counters
- **User Dashboard**: Manage uploaded notes with edit/delete options
- **Admin Panel**: Content moderation and user management

### ✨ Extra Features
- **Like/Bookmark System**: Users can like and bookmark their favorite notes
- **Download Counter**: Track download statistics for each note
- **Trending Notes**: Discover popular content based on downloads and likes
- **Recent Uploads**: Stay updated with the latest study materials
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Real-time Updates**: Live data synchronization using Firebase

## Technology Stack

### Frontend
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Tailwind CSS
- **JavaScript (ES6+):** Interactive functionality with Firebase SDK

### Backend
- **Firebase Authentication**: User authentication and authorization
- **Firebase Firestore**: NoSQL database for storing notes and user data
- **Firebase Storage**: Secure file storage for PDF documents
- **Firebase Hosting**: (Optional) For deployment

## Project Structure

```
CampusNotes/
├── index.html          # Main application page
├── admin.html          # Admin panel interface
├── styles.css          # Custom styles and animations
├── app.js             # Main application JavaScript
├── admin.js           # Admin panel JavaScript
├── firebase-config.js # Firebase configuration
└── README.md          # This file
```

## Setup Instructions

### 1. Firebase Project Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password method)
4. Create Firestore Database
5. Set up Storage bucket
6. Get your Firebase configuration

### 2. Configure Firebase
1. Open `firebase-config.js`
2. Replace the placeholder configuration with your Firebase project details:
```javascript
const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};
```

### 3. Security Rules
Set up the following Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Anyone can read approved notes
    match /notes/{noteId} {
      allow read: if resource.data.isApproved == true;
      allow write: if request.auth != null;
    }
    
    // Admin access
    match /{document=**} {
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

### 4. Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /notes/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 5. Running the Application
1. Open `index.html` in your web browser
2. Sign up for a new account
3. Start uploading and sharing notes!

## Usage Guide

### For Students
1. **Create Account**: Sign up with your email and create your profile
2. **Upload Notes**: Click "Upload Notes" to share your study materials
3. **Browse Content**: Use the sidebar to navigate through different sections
4. **Search & Filter**: Use the search bar and course filters to find specific notes
5. **Interact**: Like, bookmark, and download notes you find helpful

### For Admins
1. **Access Admin Panel**: Navigate to `admin.html`
2. **Moderate Content**: Approve or reject uploaded notes
3. **Manage Users**: View user information and assign admin roles
4. **View Reports**: Handle user reports and inappropriate content
5. **Analytics**: Monitor platform usage and popular content

## Database Schema

### Users Collection
```javascript
{
  name: string,
  email: string,
  college: string,
  isAdmin: boolean,
  createdAt: timestamp
}
```

### Notes Collection
```javascript
{
  title: string,
  course: string,
  subject: string,
  description: string,
  fileUrl: string,
  fileName: string,
  fileSize: number,
  uploadedBy: string (user ID),
  uploaderName: string,
  uploaderEmail: string,
  isApproved: boolean,
  downloads: number,
  likes: number,
  views: number,
  createdAt: timestamp
}
```

### Reports Collection
```javascript
{
  noteId: string,
  reporterId: string,
  reporterName: string,
  reporterEmail: string,
  reason: string,
  status: string, // 'pending', 'resolved', 'dismissed'
  createdAt: timestamp
}
```

## Features in Detail

### Authentication System
- Email/password authentication
- User profile creation
- Session management
- Admin role assignment

### File Management
- PDF upload with size validation
- Secure storage in Firebase Storage
- Download tracking
- File metadata management

### Search & Discovery
- Full-text search across titles, subjects, and descriptions
- Course-based filtering
- Trending algorithms based on downloads and likes
- Recent uploads section

### User Interaction
- Like/bookmark system
- Download counters
- View tracking
- Personal dashboard

### Admin Features
- Content moderation
- User management
- Analytics dashboard
- Report handling system

## Customization

### Adding New Courses
Edit the course options in `index.html`:
```html
<option value="NEW_COURSE">New Course Name</option>
```

### Styling
Modify `styles.css` to customize:
- Color schemes
- Animations
- Layout components
- Responsive breakpoints

### Additional Features
The application is designed to be easily extensible:
- Add new file type support
- Implement comment system
- Add notification features
- Integrate with external APIs

## 🚀 Deployment

### Firebase Hosting Deployment

1. **Install Firebase Tools**
   ```bash
   npm install -g firebase-tools
   # or locally
   npm install firebase-tools --save-dev
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Deploy to Production**
   ```bash
   npm run deploy
   ```

4. **Deploy Preview Channel**
   ```bash
   npm run deploy:preview
   ```

### Manual Deployment

1. Open the Firebase Console
2. Go to Hosting section
3. Upload the entire project folder
4. Configure hosting settings

### Environment Variables

The application uses Firebase configuration directly in `firebase-config.js`. For production:

1. Ensure all Firebase services are enabled
2. Configure security rules
3. Set up proper indexes in Firestore

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions:
1. Check the Firebase documentation
2. Review the console for error messages
3. Verify Firebase configuration
4. Test security rules

## License

This project is open source and available under the [MIT License](LICENSE).

## Future Enhancements

- [ ] Comment system for notes
- [ ] Real-time notifications
- [ ] Mobile app development
- [ ] Advanced analytics
- [ ] Social sharing features
- [ ] Offline support
- [ ] Multiple file format support
- [ ] Study groups feature
- [ ] Integration with learning management systems

---

**Happy Learning! 📚✨**
