# ConceptCraftr

From 'lfg' to launch: Scope your MVP in minutes.

A Farcaster Frame (Base Mini App) that helps solo founders quickly define and scope their web3/web2 app ideas through an interactive AI-powered process.

## Features

- **Problem Framing Bot**: Guides users through identifying core problems and target audiences
- **Instant MVP Generator**: Suggests 3 lean MVP ideas with revenue models
- **MECE Pain Point Breakdown**: Comprehensive problem space analysis
- **80/20 Focus & Launch Blueprint**: Prioritized features and go-to-market strategy
- **Self-Critique & Validation**: Risk assessment with 24-hour validation steps
- **Micro-transactions**: Pay-per-scope generation via Base network

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **AI**: OpenAI GPT-4
- **Blockchain**: Base Network for payments
- **Frame**: Farcaster Frame SDK

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd conceptcraftr
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser** to [http://localhost:3000](http://localhost:3000)

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key for AI chat functionality
- `DATABASE_URL`: Database connection string (SQLite for development)
- `BASE_RPC_URL`: Base network RPC endpoint
- `FARCASTER_HUBS_API_URL`: Farcaster Hubs API endpoint

## API Endpoints

- `POST /api/chat`: AI chat functionality
- `POST /api/sessions`: Create user sessions
- `GET /api/sessions`: Fetch session data
- `POST /api/scopes`: Save completed scopes
- `GET /api/scopes`: Fetch scope data

## User Flow

1. **Welcome**: User describes their problem or says 'lfg'
2. **Problem Framing**: Bot refines the problem statement
3. **MVP Generation**: Bot suggests 3 MVP ideas
4. **Pain Point Analysis**: MECE breakdown of problem space
5. **Launch Blueprint**: 80/20 focus and go-to-market strategy
6. **Risk Assessment**: Critical assumptions and validation steps
7. **Payment**: Micro-transaction via Base network
8. **Delivery**: Complete scope with all insights

## Business Model

- **Pricing**: $1-$5 per detailed scope generation
- **Free Tier**: Initial problem framing and basic MVP suggestions
- **Payment**: Base network micro-transactions
- **Target**: Solo founders and early-stage entrepreneurs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

