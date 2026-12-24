<div align="center">

<h1 align="center">
  <img src="public/portfolio.svg" alt="logo" width="60" align="absmiddle">
  Portfolio
</h1>

> Portfolio built with React, Vite, and TypeScript, with pages for projects, open source work, blog posts, and contact details.

**Live at:** [sameer-khan.xyz](https://sameer-khan.xyz)

</div>

---

![Portfolio screenshot 1](public/images/overview/overview1.png)

<details>
<summary>More screenshots</summary>

![Portfolio screenshot 2](public/images/overview/overview2.png)
![Portfolio screenshot 3](public/images/overview/overview3.png)
![Portfolio screenshot 4](public/images/overview/overview4.png)
![Portfolio screenshot 5](public/images/overview/overview5.png)
![Portfolio screenshot 6](public/images/overview/overview6.png)
![Portfolio screenshot 7](public/images/overview/overview7.png)

</details>

## Features

- **Navbar:** Floating frosted-glass bar with dashed borders and a pill-shaped menu on mobile. The name is set in Amsterdam Handwriting.
- **GitHub activity:** Contribution graph for the last year and up to six repositories
- **Content pages:** List and detail pages for projects, open source work, and blog posts.
- **Markdown blog:** Posts are written in Markdown, with GitHub Flavored Markdown support.
- **Themes:** System, light, and dark modes.
- **Motion:** Fade-in sections and smooth scrolling.

## Tech Stack

| Area                | Tools                                                              |
| :------------------ | :----------------------------------------------------------------- |
| Frontend            | React 19, TypeScript, Vite                                         |
| Styling             | Tailwind CSS 4, shadcn/ui                                          |
| Animation           | Motion, Lenis                                                      |
| Routing             | React Router                                                       |
| Content             | react-markdown, remark-gfm                                         |
| Backend and hosting | Vercel Functions on the Bun runtime, Vercel                        |
| Toolchain           | Bun (package manager, runtime, `bun check`, `bun lint`, `bun fmt`) |

## How GitHub Data Is Loaded

The browser requests `/api/github?username=<name>`. The function in `api/github.ts` then fetches:

1. Contribution data from [github-contributions-api.jogruber.de](https://github-contributions-api.jogruber.de).
2. Repository data from the GitHub REST API, using `GITHUB_TOKEN` if it is set.

The token stays on the server. Successful responses are cached for one hour on Vercel to reduce upstream requests.

## Local Development

### Prerequisites

- Bun 1.5.0 or later: <https://bun.com/docs/installation>

### Installation

```bash
git clone https://github.com/voidd-sam/portfolio-obsidian.git
cd Portfolio-obsidian
bun install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

| Variable       | Required | Description                                                          |
| :------------- | :------- | :------------------------------------------------------------------- |
| `GITHUB_TOKEN` | No       | Raises the GitHub REST API limit from 60 to 5,000 requests per hour. |

### Running the Application

Start the frontend:

```bash
bun run dev
```

In a second terminal, start the API:

```bash
bun run dev:api
```

Open `http://localhost:5173`. Vite forwards `/api` requests to port 3000. Without the API server, GitHub activity does not load.

### Scripts

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `bun run dev`     | Start the development server            |
| `bun run dev:api` | Start the local API server on port 3000 |
| `bun run build`   | Type-check and build for production     |
| `bun run preview` | Preview the production build            |
| `bun run check`   | Type-check with `bun check`             |
| `bun run lint`    | Lint with `bun lint`                    |
| `bun run fmt`     | Format with `bun fmt`                   |

## Project Structure

```
├── api/                 # Serverless function for GitHub data
├── public/              # Images, fonts, icons, resume PDFs
├── src/
│   ├── components/      # UI components
│   ├── data/            # Projects, blog posts, tech, social links
│   ├── features/        # Theme toggle
│   ├── lib/             # Utilities
│   ├── pages/           # Route pages
│   ├── providers/       # Theme provider
│   └── index.css        # Global styles and Tailwind configuration
├── server.ts            # Local API server for development (Bun.serve)
├── vercel.json          # Bun version, install/build commands, rewrites for API and client-side routes
└── vite.config.ts       # Vite and API proxy configuration
```

## Deployment

1. Push the code to GitHub.
2. Import the repository into Vercel, which detects Vite automatically.
3. Optionally, add `GITHUB_TOKEN` in the project's environment variables.
4. Deploy. Vercel builds the frontend and the function in `api/`.

---

###### Credit: [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio)

<div align="center">
  <sub>
    Thanks for stopping by. <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Bear.png" alt="Bear" width="30" height="30" />
  </sub>
</div>
