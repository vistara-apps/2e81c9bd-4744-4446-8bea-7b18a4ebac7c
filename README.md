# TaskSpark - Ignite Your Impact

A Base MiniApp connecting users with local micro-volunteer tasks via AI matching for urgent, time-bound needs.

## Features

- **AI-Powered Volunteer Matching**: Instantly match users with nearby, time-sensitive volunteer opportunities
- **Skill-Based Micro-Tasking**: Small, manageable volunteer tasks that can be completed quickly
- **Personalized Opportunity Curation**: Tailored recommendations based on interests and skills
- **In-Frame Farcaster Actions**: Seamless engagement directly from Farcaster feed
- **Impact Tracking & Social Sharing**: Track volunteer hours and share achievements

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Copy `.env.local` and add your OnchainKit API key:
   ```bash
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network via OnchainKit
- **MiniApp**: Coinbase MiniKit for Farcaster integration
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Main page component
├── providers.tsx      # MiniKit and OnchainKit providers
├── globals.css        # Global styles and Tailwind
└── loading.tsx        # Loading UI

components/
├── AppShell.tsx       # Main app layout
├── TaskDiscovery.tsx  # Task discovery and filtering
├── TaskCard.tsx       # Individual task display
├── ProfileSection.tsx # User profile and stats
└── ui/               # Reusable UI components

lib/
├── types.ts          # TypeScript type definitions
├── utils.ts          # Utility functions
└── mockData.ts       # Mock data for development
```

## Key Components

### TaskCard
Displays volunteer opportunities with:
- Task details and requirements
- Urgency indicators
- Location and time information
- Accept/Interest actions

### AI Matching Engine
- Matches users based on skills and availability
- Considers location proximity
- Prioritizes urgent tasks
- Provides match confidence scores

### Impact Tracking
- Logs volunteer hours automatically
- Tracks tasks completed
- Shows organizations helped
- Maintains volunteer streaks

## Development

The app uses mock data for development. In production, you would:

1. Replace mock data with real API calls
2. Implement proper user authentication
3. Add real-time notifications
4. Integrate with actual volunteer organizations
5. Implement the AI matching algorithm

## Deployment

This is a Next.js app that can be deployed to Vercel, Netlify, or any platform supporting Node.js.

For Base MiniApp deployment, ensure:
- Environment variables are properly set
- The app is accessible via HTTPS
- Proper manifest configuration for Farcaster frames

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
