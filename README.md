# TurboRepo + Shadcn UI + Tailwind CSS Template

A scalable and modern monorepo template built with [Turborepo](https://turbo.build/repo), [Shadcn UI](https://shadcn-ui.com/), and [Tailwind CSS](https://tailwindcss.com/). Designed for rapid development of full-stack React/Next.js projects with reusable components and optimized developer experience.

---

## Features

- **Turborepo Monorepo Setup** – Organize multiple apps and packages efficiently with built-in caching and task running.
- **Tailwind CSS** – Utility-first CSS framework for fast UI development.
- **Shadcn UI** – Prebuilt, customizable components for modern interfaces.
- **Next.js Ready** – Preconfigured for Next.js apps with TypeScript support.
- **TypeScript Support** – Strong typing across apps and packages.
- **ESLint & Prettier** – Enforce code quality and consistency.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/turbo-shadcn-tailwind-template.git
cd turbo-shadcn-tailwind-template
```

### 2. Install dependencies

```bash
npm install
```

> This template uses [npm](https://www.npmjs.com/) as the package manager.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

---

## Folder Structure

```
.
├── apps/                  # All applications
│   └── web/               # Main web app
├── packages/              # Shared packages and components
│   └── ui/                # Shadcn UI components
├── turbo.json             # Turborepo config
├── tailwind.config.js     # Tailwind CSS config
└── package.json
```

---

## Usage

- Add new apps inside `apps/`.
- Add shared components/utilities inside `packages/`.
- Use `npm run dev` to run all apps concurrently with Turborepo.

---

## Contributing

Contributions are welcome! Submit issues or pull requests to improve this template.

---

## License

This project is open-source under the [MIT License](LICENSE).

---

## Acknowledgements

- [Turborepo](https://turbo.build/repo)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn UI](https://shadcn-ui.com/)

> 🚀 Build scalable apps faster with this ready-to-use template!
