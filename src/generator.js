const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const yaml = require('js-yaml');

class PortfolioGenerator {
  constructor(dataDir = './data', templateDir = './templates', outputDir = './output') {
    this.dataDir = dataDir;
    this.templateDir = templateDir;
    this.outputDir = outputDir;
    this.data = {};
  }

  // Read and parse YAML configuration
  loadConfig() {
    const configPath = path.join(this.dataDir, 'config.yaml');
    if (fs.existsSync(configPath)) {
      const fileContent = fs.readFileSync(configPath, 'utf8');
      this.data.config = yaml.load(fileContent);
    } else {
      console.warn('Warning: config.yaml not found. Using defaults.');
      this.data.config = {};
    }
  }

  // Read and parse markdown files
  loadMarkdownContent() {
    const contentDir = path.join(this.dataDir, 'content');
    this.data.content = {};

    if (!fs.existsSync(contentDir)) {
      console.warn('Warning: content directory not found.');
      return;
    }

    const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.md'));

    files.forEach(file => {
      const filePath = path.join(contentDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const name = path.basename(file, '.md');

      // Parse frontmatter and content
      const parsed = this.parseFrontmatter(content);
      this.data.content[name] = {
        meta: parsed.frontmatter,
        html: marked(parsed.content)
      };
    });
  }

  // Parse frontmatter from markdown
  parseFrontmatter(content) {
    const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
    const match = content.match(frontmatterRegex);

    if (match) {
      return {
        frontmatter: yaml.load(match[1]) || {},
        content: match[2]
      };
    }

    return {
      frontmatter: {},
      content: content
    };
  }

  // Load projects from YAML
  loadProjects() {
    const projectsPath = path.join(this.dataDir, 'projects.yaml');
    if (fs.existsSync(projectsPath)) {
      const fileContent = fs.readFileSync(projectsPath, 'utf8');
      this.data.projects = yaml.load(fileContent) || [];
    } else {
      this.data.projects = [];
    }
  }

  // Simple template engine
  renderTemplate(templateName, data) {
    const templatePath = path.join(this.templateDir, `${templateName}.html`);
    let template = fs.readFileSync(templatePath, 'utf8');

    // Replace variables
    template = template.replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, (match, key) => {
      return this.getNestedValue(data, key) || '';
    });

    // Handle loops: {{#each items}}...{{/each}}
    template = template.replace(/\{\{#each (\w+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (match, arrayName, innerTemplate) => {
      const array = data[arrayName] || [];
      return array.map(item => {
        let itemHtml = innerTemplate;
        Object.keys(item).forEach(key => {
          const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
          itemHtml = itemHtml.replace(regex, item[key] || '');
        });
        return itemHtml;
      }).join('');
    });

    // Handle conditionals: {{#if variable}}...{{/if}}
    template = template.replace(/\{\{#if (\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (match, varName, content) => {
      return data[varName] ? content : '';
    });

    return template;
  }

  // Get nested value from object (e.g., "config.name")
  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  // Create output directory
  ensureOutputDir() {
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
  }

  // Copy assets (CSS, images, etc.)
  copyAssets() {
    const assetsDir = path.join(this.templateDir, 'assets');
    const outputAssetsDir = path.join(this.outputDir, 'assets');

    if (fs.existsSync(assetsDir)) {
      this.copyDir(assetsDir, outputAssetsDir);
    }
  }

  // Recursively copy directory
  copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        this.copyDir(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }

  // Generate the portfolio site
  generate() {
    console.log('🚀 Starting portfolio generation...');

    // Load all data
    this.loadConfig();
    this.loadMarkdownContent();
    this.loadProjects();

    // Prepare output directory
    this.ensureOutputDir();

    // Prepare template data
    const templateData = {
      ...this.data.config,
      about: this.data.content.about?.html || '',
      projects: this.data.projects,
      skills: this.data.config.skills || [],
      experience: this.data.config.experience || [],
      education: this.data.config.education || []
    };

    // Generate index.html
    const html = this.renderTemplate('index', templateData);
    const outputPath = path.join(this.outputDir, 'index.html');
    fs.writeFileSync(outputPath, html);

    // Copy assets
    this.copyAssets();

    console.log('✅ Portfolio generated successfully!');
    console.log(`📁 Output directory: ${this.outputDir}`);
    console.log(`🌐 Open ${outputPath} in your browser to view your portfolio.`);
  }
}

// Run the generator
if (require.main === module) {
  const generator = new PortfolioGenerator();
  generator.generate();
}

module.exports = PortfolioGenerator;
