<h1 align="center">Venture Portal</h1>
<p align="center"><strong>One workspace for ventures, builds, research, contacts and your Drive files.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vercel-serverless-000000?style=flat-square&logo=vercel"/>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square"/>
</p>

<p align="center"><img src="docs/screenshots/dashboard.png" alt="Dashboard" width="900"/></p>

| Venture | Tech |
|---------|------|
| ![Venture page](docs/screenshots/venture.png) | ![Tech page](docs/screenshots/tech.png) |

![Contacts page](docs/screenshots/contacts.png)

<sub>All names, figures and files shown are fictional sample data.</sub>

## 🎯 Features

- **Dashboard** — Overview of Venture, Tech, Research, and Contacts with KPI cards
- **Venture Page** — Core module with:
  - KPI section (active projects, completion rate, revenue)
  - Action buttons (Build Product / Sell & Learn) with modal forms
  - Timeline board — add, complete, and delete tasks
  - Event clusters — organized by Project (Running Money) and Company Proprietary Products
  - Drag & drop file attachment from Google Drive panel
- **Tech Page** — Builds, deployments, and system health metrics
- **Research Page** — Documents, experiments, and insights tracking
- **Contacts Page** — Connection management with search and add functionality
- **Google Drive Panel** — Right-side collapsible panel with file browser, search, and upload
- **File Preview** — Image and PDF preview modals
- **Data Persistence** — All data saved to `localStorage`

## 🧩 Tech Stack

- **Frontend:** React 18 + Hooks + Context API
- **Styling:** Tailwind CSS
- **Backend:** Vercel Serverless Functions (Node.js)
- **Storage:** Google Drive API (files) + localStorage (app state)
- **Icons:** Lucide React

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Vercel CLI (optional, for deployment)

### Local Development

```bash
# 1. Clone the project
git clone https://github.com/ketratech/venture-portal.git
cd venture-portal

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will be available at `http://localhost:3000`.

`npm start` runs the front end only. The dev server proxies `/api/*` to port 3001, so use `vercel dev` below to get the Drive panel's sample files.

### Vercel Local Development (with serverless functions)

```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Run locally with serverless functions
vercel dev
```

## ☁️ Google Drive Setup (Production)

The app includes mock data for demonstration. To connect to real Google Drive:

### 1. Create a Google Cloud Project

- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Create a new project
- Enable the **Google Drive API**

### 2. Create a Service Account

- Navigate to **IAM & Admin > Service Accounts**
- Create a service account
- Generate a JSON key file

### 3. Share Your Drive Folder

- Create a folder in Google Drive
- Share it with the service account email (e.g., `your-service@project.iam.gserviceaccount.com`)
- Copy the folder ID from the URL

### 4. Configure Environment Variables

Create a `.env.local` file:

```env
GOOGLE_CLIENT_EMAIL=your-service@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_DRIVE_FOLDER_ID=your-folder-id
```

> **Note:** The private key must have `\n` escaped newlines for Vercel environment variables.

### 5. Enable the Real API Code

Run `npm i googleapis`, then in `api/files.js` uncomment the `require` line and the Google Drive block, and remove the mock data section. Real upload in `api/upload.js` is not implemented yet.

### 6. Deploy to Vercel

```bash
vercel --prod
```

Set environment variables in the Vercel dashboard under **Project Settings > Environment Variables**.

## 📁 Project Structure

```
venture-portal/
├── api/
│   ├── files.js          # GET /api/files — list Drive files
│   └── upload.js         # POST /api/upload — upload file
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── Topbar.js
│   │   ├── Dashboard.js
│   │   ├── VenturePage.js
│   │   ├── KPISection.js
│   │   ├── ActionButtons.js
│   │   ├── TimelineBoard.js
│   │   ├── EventCluster.js
│   │   ├── EventCard.js
│   │   ├── DrivePanel.js
│   │   ├── FileItem.js
│   │   ├── FileDropZone.js
│   │   ├── PreviewModal.js
│   │   ├── TechPage.js
│   │   ├── ResearchPage.js
│   │   └── ContactsPage.js
│   ├── context/
│   │   └── AppContext.js   # Global state + localStorage persistence
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vercel.json
```

## 🧪 Testing Checklist

- [ ] **Drag & Drop** — Drag a file from the Drive panel and drop it onto an Event Card
- [ ] **File Preview** — Click an attached file chip to open the preview modal
- [ ] **Remove File** — Hover over an attached file and click the X to detach
- [ ] **Add Task** — Click "Add Task" in the Timeline, enter title and date
- [ ] **Complete Task** — Click the checkbox to mark a task complete
- [ ] **Delete Task** — Click the trash icon to remove a task
- [ ] **Create Event** — Click "Build Product" or "Sell / Learn" and fill the form
- [ ] **Delete Event** — Click the trash icon on an Event Card
- [ ] **Expand Event** — Click the chevron to expand event details
- [ ] **Data Persistence** — Refresh the page and verify all data is restored
- [ ] **Drive Panel** — Toggle the Drive panel on/off via sidebar or topbar
- [ ] **Search Files** — Type in the Drive panel search box to filter files
- [ ] **Upload File** — Click "Upload File" in the Drive panel to add a new file
- [ ] **Navigation** — Click sidebar items to switch between pages
- [ ] **Responsive** — Resize browser to test responsive layout

## 🎨 UI/UX Notes

- Clean, modern design inspired by Notion + Trello
- Smooth animations on page transitions and interactions
- Collapsible sidebar and Drive panel
- Drag-over states highlight drop zones
- Color-coded event clusters
- Overdue tasks highlighted in red

## ⚠️ Constraints

- **No authentication.** Add it before connecting a real Drive folder or deploying publicly, because anyone with the URL could call the API
- Built for a very small team
- No database (localStorage persistence)
- Mock Google Drive data included (replace with real API for production)
- Designed for desktop use primarily

## 📄 License

[MIT](LICENSE)
