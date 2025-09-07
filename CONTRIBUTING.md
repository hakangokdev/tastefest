# Contributing to TasteFest 🍽️

Thank you for considering contributing to TasteFest! We welcome contributions from everyone.

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Git

### Setup Development Environment

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/tastefest.git
   cd tastefest
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Create a branch for your feature**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📋 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code style and conventions
- Use meaningful variable and function names
- Add comments for complex logic

### File Structure
```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable React components
└── styles/          # Global styles and CSS
```

### Component Guidelines
- Use functional components with hooks
- Keep components small and focused
- Use TypeScript interfaces for props
- Include proper error handling

### CSS Guidelines
- Use Tailwind CSS classes for styling
- Follow the existing design system
- Use CSS custom properties for colors
- Maintain responsive design principles

## 🧪 Testing

### Running Tests
```bash
# Run linting
npm run lint

# Check TypeScript
npm run type-check

# Build project
npm run build
```

### Testing Guidelines
- Test your changes locally before submitting
- Ensure responsive design works on different screen sizes
- Check accessibility with screen readers
- Verify performance on slower networks

## 🔄 Submitting Changes

### Pull Request Process

1. **Update your branch**
   ```bash
   git checkout main
   git pull upstream main
   git checkout feature/your-feature-name
   git rebase main
   ```

2. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add meaningful commit message"
   ```

3. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Create a Pull Request**
   - Go to the original repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

### Commit Message Format
```
type(scope): description

Examples:
feat(auth): add user registration form
fix(contact): resolve form validation issues
docs(readme): update installation instructions
style(ui): improve button hover animations
```

### PR Checklist
- [ ] Code follows the project's style guidelines
- [ ] Self-review of the code completed
- [ ] Code is commented, particularly in hard-to-understand areas
- [ ] Changes generate no new warnings
- [ ] Tests have been added that prove the fix is effective
- [ ] New and existing tests pass locally

## 🐛 Bug Reports

### Before Submitting a Bug Report
- Check if the bug has already been reported
- Ensure you're using the latest version
- Check if it's actually a bug and not a feature

### Bug Report Template
```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
- OS: [e.g. macOS, Windows]
- Browser: [e.g. Chrome, Firefox]
- Version: [e.g. 22]
- Device: [e.g. Desktop, Mobile]
```

## 💡 Feature Requests

### Before Submitting a Feature Request
- Check if the feature has already been requested
- Consider if it fits the project's goals
- Think about the implementation complexity

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
A clear description of any alternative solutions.

**Additional context**
Add any other context or screenshots about the feature request.
```

## 🏷️ Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements or additions to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `question` - Further information is requested

## 📝 Code Review Process

1. **Automated checks** - All PRs must pass automated checks
2. **Manual review** - Code will be reviewed by maintainers
3. **Feedback** - Address any feedback or requested changes
4. **Approval** - PR will be merged after approval

## 🤝 Community Guidelines

### Be Respectful
- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what is best for the community

### Be Collaborative
- Help others learn and grow
- Share knowledge and experiences
- Provide constructive feedback
- Be patient with newcomers

## 📞 Getting Help

- **Documentation**: Check the README and project documentation
- **Issues**: Search existing issues or create a new one
- **Discussions**: Use GitHub Discussions for questions
- **Contact**: Reach out to [@hakangokdev](https://github.com/hakangokdev)

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributor section
- Release notes
- Project documentation

Thank you for contributing to TasteFest! 🎉
