# Quick Start Guide

## Step 1: Install Dependencies

```bash
npm install
```

This will install all the required development dependencies (TypeScript, Rollup, etc.)

## Step 2: Build the Package

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Bundle the code for both CommonJS and ES modules
- Copy CSS files to the `dist` folder
- Generate TypeScript definition files

## Step 3: Test the Package

### Option A: Test with the Test HTML File (Easiest)

1. After building, start a local server in the project directory:

**Using Node.js (npx - recommended):**
```bash
npx serve .
```

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

2. Open your browser and navigate to:
   - `http://localhost:3000/test.html` (if using npx serve)
   - `http://localhost:8000/test.html` (if using Python/PHP)

### Option B: Test with the Example HTML File

Follow the same steps as Option A, but navigate to:
   - `http://localhost:3000/example/index.html`

### Option B: Create a Simple Test File

Create a test HTML file in the root directory:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Toast Test</title>
  <link rel="stylesheet" href="./dist/styles.css">
</head>
<body>
  <button onclick="testToast()">Show Toast</button>
  <script type="module">
    import { toast } from './dist/index.esm.js';
    window.testToast = () => {
      toast.success('Hello from toast!');
    };
  </script>
</body>
</html>
```

## Step 4: Use in Your Project

### For Development (Watch Mode)

```bash
npm run dev
```

This will watch for changes and rebuild automatically.

### For Production

After building, you can:

1. **Link locally** (for testing in another project):
   ```bash
   npm link
   # Then in your other project:
   npm link toast-message
   ```

2. **Publish to npm**:
   ```bash
   npm publish
   ```

3. **Use directly** from the `dist` folder in your projects

## Development Workflow

1. Make changes to files in `src/`
2. Run `npm run build` to compile
3. Test using the example or your own test file
4. Repeat!

## Troubleshooting

- **Module not found errors**: Make sure you've run `npm install` and `npm run build`
- **CSS not loading**: Ensure `dist/styles.css` exists (created during build)
- **ES module errors in browser**: Use a local server, not `file://` protocol

