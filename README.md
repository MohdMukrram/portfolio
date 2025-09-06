# Mukrram's Portfolio

A modern, responsive portfolio website built with React and TailwindCSS, showcasing my work as an AI enthusiast, startup builder, and computer science student.

## 🚀 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Sections**:
  - Hero section with social links and call-to-actions
  - About section with animated profile and highlights
  - Skills section with animated progress bars
  - Projects showcase with detailed cards
  - GitHub and LeetCode profile integration
  - Contact form with validation
- **Performance Optimized**: Fast loading with optimized assets
- **SEO Ready**: Meta tags and structured data for better search visibility

## 🛠️ Tech Stack

- **Frontend**: React 18, TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Build Tool**: Create React App
- **Deployment**: Vercel/Netlify ready

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/mukrram/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Personal Information
Update the following files with your information:

- **Hero Section**: `src/components/Hero.js`
  - Name, tagline, and description
  - Social media links
  - Resume download link

- **About Section**: `src/components/About.js`
  - Personal introduction
  - Background and interests
  - Profile image (replace placeholder)

- **Skills Section**: `src/components/Skills.js`
  - Programming languages and proficiency levels
  - Technologies and tools

- **Projects Section**: `src/components/Projects.js`
  - Project details, descriptions, and links
  - Technology stacks
  - GitHub and demo URLs

- **Contact Section**: `src/components/Contact.js`
  - Contact information
  - Email integration (EmailJS setup required)

### Styling
- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update `src/index.css` for different font families
- **Animations**: Customize animations in individual components

### Email Integration
To enable the contact form:

1. Sign up for [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Add your EmailJS configuration to `src/components/Contact.js`

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with default settings

### Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to [Netlify](https://netlify.com)
3. Configure custom domain if needed

### Manual Deployment
```bash
npm run build
```
Upload the contents of the `build` folder to your web server.

## 🔧 Environment Variables

Create a `.env` file for sensitive configuration:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
REACT_APP_GITHUB_USERNAME=your_github_username
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mukrram/portfolio/issues).

## 📞 Contact

- **Email**: mukrram@example.com
- **LinkedIn**: [linkedin.com/in/mukrram](https://linkedin.com/in/mukrram)
- **GitHub**: [github.com/mukrram](https://github.com/mukrram)
- **Portfolio**: [mukrram.dev](https://mukrram.dev)

---

⭐ Star this repository if you found it helpful!
