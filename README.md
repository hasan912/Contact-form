# Next.js Contact Form with API Routes

A modern, fully-functional contact form built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion animations.

## ✨ Features

- 📧 **Email Integration** - Sends emails using Nodemailer
- 💾 **Local Storage** - Stores all messages in `data/messages.json`
- 🚀 **API Routes** - Backend API powered by Next.js
- ⏱️ **Rate Limiting** - Simple timestamp-based rate limiting (3 requests per minute)
- 🎨 **Beautiful UI** - Modern design with Tailwind CSS
- ✨ **Smooth Animations** - Framer Motion animations throughout
- ✅ **Form Validation** - Client and server-side validation
- 📱 **Responsive Design** - Works on all devices
- 🎯 **TypeScript** - Fully typed for better development experience

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd "d:\Aykays Project\Contact form"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```
   (If port 3000 is busy, it will use 3001)

## 📁 Project Structure

```
Contact form/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # API endpoint with rate limiting
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   └── ContactForm.tsx           # Main contact form component
├── data/
│   └── messages.json             # Stored contact messages
├── public/                       # Static files
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

## 🔧 How It Works

### 1. Frontend Form (`components/ContactForm.tsx`)
- React component with form state management
- Real-time form validation
- Sends data to API using `fetch()`
- Displays success/error messages dynamically
- Smooth animations with Framer Motion

### 2. Backend API (`app/api/contact/route.ts`)
- Validates incoming data
- **Rate limiting**: Max 3 requests per minute per IP
- Sends email via Nodemailer
- **Saves message to `data/messages.json`**
- Returns success/error responses

### 3. Data Storage (`data/messages.json`)
All contact form submissions are automatically saved with:
- Unique ID
- Name, Email, Phone, Subject, Message
- Timestamp
- Client IP address

## 📧 Email Configuration

### Development (Default)
Currently uses Ethereal Email (test account) for development:
- Emails are not actually sent
- Preview URLs are logged to console
- Perfect for testing

### Production Setup

1. **Create a `.env.local` file:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   CONTACT_EMAIL=recipient@example.com
   ```

2. **Update `app/api/contact/route.ts`:**
   - Comment out the test account code
   - Uncomment the production transporter configuration

### Gmail Setup
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `.env.local`

## 🛡️ Rate Limiting

Simple timestamp-based rate limiting is implemented:
- **Limit**: 3 requests per minute per IP address
- **Window**: 60 seconds
- **Response**: 429 status with retry time

You can adjust these in `app/api/contact/route.ts`:
```typescript
const RATE_LIMIT_WINDOW = 60000  // milliseconds
const MAX_REQUESTS = 3           // requests per window
```

## 🎨 Customization

### Colors
Update `tailwind.config.ts` to change the color scheme.

### Form Fields
Modify `components/ContactForm.tsx` to add/remove fields.

### Validation
Update validation logic in both:
- `components/ContactForm.tsx` (client-side)
- `app/api/contact/route.ts` (server-side)

## 📦 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, the app will automatically use port 3001.

### Emails Not Sending
- Check console for preview URLs (development mode)
- Verify SMTP credentials (production mode)
- Check email spam folder

### Messages Not Saving
- Ensure `data/` directory exists
- Check file permissions
- View console for error messages

## 📝 Viewing Saved Messages

Messages are saved in `data/messages.json`. You can:
- View the file directly
- Build an admin panel to display messages
- Export to CSV/Excel for analysis

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Nodemailer** - Email sending
- **React Icons** - Icon library

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
- Compatible with any Node.js hosting
- Ensure environment variables are set
- Build with `npm run build`

## 📄 License

MIT

## 🤝 Support

For issues or questions:
- Check the console for error messages
- Review `data/messages.json` for saved data
- Verify all dependencies are installed

---

Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion
