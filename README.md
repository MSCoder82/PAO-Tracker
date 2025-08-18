# PAO-Tracker

This project uses [Supabase](https://supabase.com) to store units and users so they can stay in sync across devices.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Provide your Supabase credentials via environment variables:
   ```bash
   export SUPABASE_URL=https://your-project.supabase.co
   export SUPABASE_ANON_KEY=your-anon-key
   ```
3. Run a sample test script (placeholder):
   ```bash
   npm test
   ```

## Code

- `src/supabaseClient.js` initializes the Supabase client.
- `src/users.js` contains helper functions for creating units and users and subscribing to real-time updates for a unit's users.

These modules form the basis for keeping PAO staff and units synchronized across devices.
