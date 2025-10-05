# 📊 Filipino Emigrants Dashboard

A comprehensive web application for tracking and visualizing Filipino emigration data with Firebase integration and advanced analytics.

## Features

### Core Features

- **Firebase Authentication**: Secure Google Sign-In integration
- **CRUD Operations**: Create, Read, Update, and Delete emigration records
- **Real-time Database**: Cloud-based data storage with Firebase Firestore
- **CSV Upload**: Bulk import data from CSV files
- **Sample Data**: Quick-load sample dataset for testing

### Data Visualizations (6 Types)

1. **Comparison Chart** (Bar Chart)
   - Compare emigrant numbers across different marital statuses per year
2. **Composition Chart** (Pie Chart)
   - Proportional breakdown of emigrants by marital status
3. **Trends Chart** (Line Chart)
   - Track emigration trends over time
4. **Distribution Chart** (Area Chart)
   - Visualize cumulative distribution of emigrants
5. **Relationships Chart** (Scatter Plot)
   - Explore correlation between single and married emigrants
6. **Geographic Chart** (Composed Chart)
   - Regional distribution of Filipino emigrants by destination

### Modern Dashboard Design

- Responsive sidebar navigation
- Beautiful card-based layout
- Statistics overview cards
- Interactive filters (year range, chart selection)
- Modern gradient backgrounds
- Smooth animations and transitions
- Mobile-responsive design

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd filipino-emigrants-app
```

2. Install dependencies:

```bash
npm install
```

3. Configure Firebase:

   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Google Sign-In)
   - Create a Firestore Database
   - Update `src/firebase.js` with your Firebase configuration

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and navigate to the displayed local URL (typically `http://localhost:5173`)

## Data Structure

The application tracks emigration data with the following fields:

| Field       | Type   | Description                                |
| ----------- | ------ | ------------------------------------------ |
| year        | Number | Year of emigration                         |
| single      | Number | Number of single emigrants                 |
| married     | Number | Number of married emigrants                |
| widower     | Number | Number of widowed emigrants                |
| separated   | Number | Number of separated emigrants              |
| divorced    | Number | Number of divorced emigrants               |
| notReported | Number | Number of emigrants with unreported status |

## CSV Upload Format

To upload data via CSV, use the following format:

```csv
year,single,married,widower,separated,divorced,notReported
2020,45000,38000,2000,1800,900,3200
2021,47000,39000,2100,1900,950,3100
```

See `sample-data.csv` for a complete example.

## 🎯 Usage

### Dashboard View

- View comprehensive statistics and visualizations
- Filter data by year range
- Toggle between different chart types
- Analyze emigration trends and patterns

### Data Management

- Add new emigration records manually
- Edit existing records
- Delete records
- Load sample data for testing
- View all records in a sortable table

### CSV Upload

- Bulk import data from CSV files
- Automatic data validation and parsing
- Real-time upload progress feedback

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **Firebase** - Backend services (Auth + Firestore)
- **Recharts** - Data visualization library
- **PapaParse** - CSV parsing library
- **react-firebase-hooks** - Firebase React hooks

## Chart Types Explanation

### Comparison (Bar Chart)

Best for comparing values across categories. Shows marital status distribution per year.

### Composition (Pie Chart)

Displays parts of a whole. Shows overall percentage breakdown of marital statuses.

### Trends (Line Chart)

Reveals patterns over time. Tracks how emigration numbers change year by year.

### Distribution (Area Chart)

Shows cumulative values over time. Visualizes the stacked distribution of all categories.

### Relationships (Scatter Plot)

Identifies correlations between variables. Explores the relationship between single and married emigrants.

### Geographic (Composed Chart)

Represents regional data. Shows emigration distribution across destination regions.

## Design Features

- **Gradient Sidebar**: Modern blue gradient navigation
- **Card-Based Layout**: Clean, organized content blocks
- **Statistics Cards**: At-a-glance metrics with icons
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Transitions**: Enhanced user experience with animations
- **Color-Coded Charts**: Consistent color scheme across visualizations

## Responsive Breakpoints

- **Desktop**: > 1200px - Full dashboard with sidebar
- **Tablet**: 768px - 1200px - Adjusted grid layouts
- **Mobile**: < 768px - Stacked layout, collapsible sidebar

## Security

- Firebase Authentication for secure user access
- Firestore security rules to protect data
- Environment variables for sensitive configuration
- Client-side validation for data integrity

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Firebase Hosting

```bash
firebase deploy
```

## License

This project is developed for educational purposes as part of Case Study #2.

## 👥 Contributors

- Your Name - Initial development

## Timeline

- **Deadline**: October 16, 2025
- **Status**: Complete with all required features and grade boosters

## Assignment Requirements Met

✅ Populate Firebase database with Filipino Emigrants datasets
✅ Implement 6 chart types (Comparison, Composition, Trends, Distribution, Relationships, Geographic)
✅ Improved front-end design for user-friendly experience
✅ **Grade Booster**: Filters for graphs and plots
✅ **Grade Booster**: CSV upload feature with Firebase integration
✅ **Grade Booster**: Dashboard layout with enhanced visual appeal

## Support

For issues or questions, please contact the development team or refer to the documentation:

- [React Documentation](https://react.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Recharts Documentation](https://recharts.org/)

---

# **Built with ❤️ for Filipino Emigration Data Analysis**

- **Frontend**: React, Vite
- **Backend**: Firebase (Firestore, Authentication)
- **Visualization**: Recharts
- **Styling**: CSS3
