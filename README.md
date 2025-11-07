# Portfolio Generator

A static site generator that creates beautiful, responsive personal portfolio websites using user input, templates, and markdown data.

## Features

- **Simple Configuration**: Define your portfolio content using YAML and Markdown files
- **Modern Design**: Clean, responsive design that looks great on all devices
- **Easy Customization**: Modify templates and styles to match your personal brand
- **Static Output**: Generates fast, static HTML pages that can be hosted anywhere
- **No Database Required**: All content is defined in simple text files
- **Markdown Support**: Write your content in Markdown with frontmatter support

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/portfolio-generator.git
cd portfolio-generator
```

2. Install dependencies:
```bash
npm install
```

3. Edit your portfolio data in the `data/` directory (see [Configuration](#configuration))

4. Generate your portfolio:
```bash
npm run build
```

5. View your portfolio:
```bash
npm run serve
```

Visit `http://localhost:3000` to see your portfolio!

## Project Structure

```
portfolio-generator/
├── data/                      # Your portfolio data
│   ├── config.yaml           # Personal information and settings
│   ├── projects.yaml         # Your projects
│   └── content/              # Markdown content files
│       └── about.md          # About section
├── templates/                 # HTML templates
│   ├── index.html            # Main template
│   └── assets/               # Template assets
│       ├── style.css         # Stylesheet
│       └── script.js         # JavaScript
├── src/                      # Generator source code
│   ├── generator.js          # Main generator script
│   └── server.js             # Development server
├── output/                   # Generated portfolio (created on build)
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Configuration

### Personal Information (`data/config.yaml`)

Edit this file to add your personal information:

```yaml
# Personal Information
name: "Your Name"
title: "Software Developer"
tagline: "Building amazing web applications"

# Contact Information
email: "your.email@example.com"
github: "https://github.com/yourusername"
linkedin: "https://linkedin.com/in/yourusername"
twitter: "https://twitter.com/yourusername"

# Skills
skills:
  - category: "Frontend Development"
    items: "HTML, CSS, JavaScript, React, Vue.js"
  - category: "Backend Development"
    items: "Node.js, Python, Express, Django"

# Experience
experience:
  - position: "Senior Developer"
    company: "Tech Company Inc."
    period: "2022 - Present"
    description: "Leading development of web applications..."
```

### Projects (`data/projects.yaml`)

Add your projects to this file:

```yaml
- name: "Project Name"
  description: "A brief description of your project"
  technologies: "React, Node.js, MongoDB"
  url: "https://example.com"
  github: "https://github.com/yourusername/project"
```

### About Section (`data/content/about.md`)

Write your bio in Markdown with optional frontmatter:

```markdown
---
title: About Me
---

I'm a passionate software developer with experience in...

My journey started when...
```

## Usage

### Build Your Portfolio

Generate static files:
```bash
npm run build
```

This creates an `output/` directory with your complete portfolio.

### Development Mode

Build and serve with auto-reload:
```bash
npm run dev
```

### Serve Only

Serve the already-built portfolio:
```bash
npm run serve
```

## Customization

### Styling

Edit `templates/assets/style.css` to customize:
- Colors (CSS variables in `:root`)
- Fonts
- Layout
- Animations

### Templates

Modify `templates/index.html` to:
- Change the layout
- Add new sections
- Reorder content

The template uses a simple templating syntax:
- `{{variable}}` - Insert a variable
- `{{#each array}}...{{/each}}` - Loop through arrays
- `{{#if condition}}...{{/if}}` - Conditional rendering

### Adding New Sections

1. Add data to `data/config.yaml`
2. Update the template in `templates/index.html`
3. Add styling in `templates/assets/style.css`

## Deployment

### GitHub Pages

1. Build your portfolio:
```bash
npm run build
```

2. Deploy the `output/` directory to GitHub Pages

### Netlify/Vercel

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `output`

### Manual Hosting

Simply upload the contents of the `output/` directory to any web server.

## Template Syntax Reference

### Variables
```html
{{name}}              <!-- Simple variable -->
{{config.email}}      <!-- Nested variable -->
```

### Loops
```html
{{#each projects}}
  <div>{{name}}</div>
{{/each}}
```

### Conditionals
```html
{{#if email}}
  <a href="mailto:{{email}}">Email me</a>
{{/if}}
```

## Markdown Features

The generator supports:
- **Headers** - `# H1`, `## H2`, etc.
- **Emphasis** - `*italic*`, `**bold**`
- **Lists** - Ordered and unordered
- **Links** - `[text](url)`
- **Code blocks** - With syntax highlighting
- **Frontmatter** - YAML metadata at the top of files

## Troubleshooting

### Port already in use
If port 3000 is already in use, modify `src/server.js` to use a different port.

### Output directory not created
Make sure you have write permissions in the project directory.

### Styles not loading
Ensure the `templates/assets/` directory structure is intact and run `npm run build` again.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

MIT License - feel free to use this for your own portfolio!

## Credits

Created with Node.js, Marked, and js-yaml.

---

Built with ❤️ for developers who want a simple, customizable portfolio solution.
