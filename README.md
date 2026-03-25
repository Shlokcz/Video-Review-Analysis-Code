# Video Review Analysis App

A modern web application for uploading video reviews, generating transcripts, summaries, and sentiment analysis highlights. Built with Next.js for a seamless user experience.

## Features

- **Video Upload**: Secure file upload with support for MP4, AVI, MOV, WEBM, and MKV formats
- **Live Preview**: Instant video preview after upload with full controls
- **Sentiment Analysis**: Comprehensive analysis including:
  - Full transcript generation
  - Executive summary
  - Positive and negative review highlights
  - Key sentiment points
  - Language detection
  - Duration tracking
- **Interactive UI**:
  - Collapsible transcript section
  - Side-by-side positive/negative review display
  - Frosted glass design with blur effects
  - Responsive layout
- **Modern Design**: Clean, professional interface with smooth animations

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Styling**: CSS Modules with custom properties
- **Icons/Images**: Next.js Image component
- **State Management**: React Hooks (useState, useRef)
- **Mock Data**: JSON-based analysis simulation

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/video-review-analysis.git
   cd video-review-analysis
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

1. **Upload Video**: Click "Choose File" to select a video review file
2. **Preview**: Wait for the video to load and preview it with controls
3. **Analyze**: Click "Analyze Review" to generate sentiment analysis
4. **View Results**:
   - Expand/collapse the transcript section
   - Review the summary and sentiment highlights
   - Check positive and negative points side-by-side

## Project Structure

```
video-review-analysis/
├── public/
│   ├── logo.jpg
│   └── ...
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── heroSection/
│       │   ├── hero.jsx
│       │   └── hero.module.css
│       └── navbar/
│           ├── navbar.jsx
│           └── navbar.module.css
├── video-review-mock-data.json
├── package.json
├── next.config.mjs
├── jsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
└── README.md
```

## Design Features

- **Frosted Glass Effect**: Backdrop blur with translucent backgrounds
- **Responsive Design**: Works on desktop and mobile devices
- **Color-Coded Sentiment**: Green for positive, red for negative reviews
- **Smooth Transitions**: Hover effects and state transitions
- **Accessibility**: Semantic HTML and keyboard navigation

## Mock Data

The application uses mock JSON data for demonstration purposes. The analysis results include:
- Realistic transcript text
- Balanced sentiment analysis
- Positive/negative point categorization
- Metadata like language and duration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or feedback, please reach out to the project maintainer.

---

**Note**: This is a demonstration project showcasing modern web development practices with Next.js. The sentiment analysis is simulated using mock data for presentation purposes.
