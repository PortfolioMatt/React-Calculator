# 🧮 Simple Calculator - React

A simple and intuitive calculator application built with React that enables basic mathematical operations with a modern and responsive user interface.

## 📋 Description

This project is a web calculator built with React that provides basic calculation functionalities. The application maintains a cumulative total and allows successive arithmetic operations, ideal for quick and simple calculations.

## ✨ Features

- ➕ **Addition**: Adds numbers to the cumulative total
- ➖ **Subtraction**: Subtracts numbers from the cumulative total
- ✖️ **Multiplication**: Multiplies the total by a number
- ➗ **Division**: Divides the total by a number (with zero-division protection)
- 🔢 **Increment/Decrement**: Quick buttons to adjust input value by ±1
- 🔄 **Reset Input**: Clears the current input field
- 🔄 **Reset Result**: Resets the total to zero
- ✅ **Input Validation**: Only accepts valid numbers and decimals
- 🎨 **Modern Interface**: Clean and professional design with thematic colors

## 🚀 Technologies Used

- **React** 19.2.0 - JavaScript library for building user interfaces
- **React Hooks** (useState) - For application state management
- **CSS3** - For interface design and styling
- **Create React App** - Project configuration tool

## 📁 Project Structure

```
calculator-assignment/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js              # Main component
│   ├── App.css             # App component styles
│   ├── Calculator.js       # Calculator component
│   ├── Calculator.css      # Calculator styles
│   ├── index.js            # Application entry point
│   ├── index.css           # Global styles
│   ├── App.test.js         # App component tests
│   ├── setupTests.js       # Test configuration
│   └── reportWebVitals.js  # Performance metrics
├── package.json
└── README.md
```

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd calculator-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the application in development mode:
```bash
npm start
```

The application will automatically open at [http://localhost:3000](http://localhost:3000)

## 📖 Usage

1. **Enter a number**: Type a number in the input field or use the + / - buttons to increment/decrement
2. **Perform operation**: Click on any of the operation buttons (Add, Subtract, Multiply, Divide)
3. **View result**: The result is displayed in the "Total" field
4. **Continue calculating**: Enter another number and repeat the process
5. **Reset**: Use "Reset Input" to clear the input or "Reset Result" to reset the total

### Usage Example

```
Total: 0
Input: 10  →  [+ Add]  →  Total: 10
Input: 5   →  [× Multiply]  →  Total: 50
Input: 2   →  [÷ Divide]  →  Total: 25
Input: 5   →  [- Subtract]  →  Total: 20
```

## 🎯 Detailed Functionalities

### Mathematical Operations

- **Addition (+)**: Adds the input value to the current total
- **Subtraction (-)**: Subtracts the input value from the current total
- **Multiplication (×)**: Multiplies the current total by the input value
- **Division (÷)**: Divides the current total by the input value
  - Includes validation to prevent division by zero
  - Shows alert if attempting to divide by zero

### Input Controls

- **Text field**: Accepts integer and decimal numbers (positive and negative)
- **Increment button (+)**: Increases the value by 1
- **Decrement button (-)**: Decreases the value by 1

### Reset Buttons

- **Reset Input**: Clears only the input field
- **Reset Result**: Resets the cumulative total to 0

## 🧪 Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload automatically when you make changes.\
You will also see lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.\
See more information about [running tests](https://facebook.github.io/create-react-app/docs/running-tests).

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for best performance.

The build is minified and the filenames include hashes.\
Your app is ready to be deployed!

See more about [deployment](https://facebook.github.io/create-react-app/docs/deployment).

## 🎨 Design and Styles

The application uses a modern and professional color scheme:

- **Primary colors**: Blue (#007bff), Green (#28a745), Red (#dc3545), Orange (#fd7e14)
- **Responsive design**: Adapts to different screen sizes
- **Intuitive interface**: Clearly identified buttons with thematic colors
- **Visual feedback**: Hover and disabled states for better user experience

## 🔧 Main Components

### Calculator.js

Main component containing all the calculator logic:

- **State**:
  - `total`: Stores the cumulative result
  - `inputValue`: Stores the current input value

- **Main functions**:
  - `handleInputChange()`: Validates and updates the input value
  - `handleAddition()`: Performs addition
  - `handleSubtraction()`: Performs subtraction
  - `handleMultiplication()`: Performs multiplication
  - `handleDivision()`: Performs division with validation
  - `handleResetInput()`: Clears the input
  - `handleResetResult()`: Resets the total
  - `handleIncrement()`: Increments the value by 1
  - `handleDecrement()`: Decrements the value by 1

## 📝 Technical Notes

- The component uses React Hooks (`useState`) for state management
- Input validation with regular expressions to allow only valid numbers
- Operation buttons are disabled when there's no input value
- Protection against division by zero with user alerts
- All calculations support decimal and negative numbers

## 🚀 Deployment

To deploy this application, you can use services such as:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag the `build` folder or connect your repository
- **GitHub Pages**: Configure in `package.json` and run `npm run deploy`
- **Heroku**: Follow the instructions for React applications

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [Create React App](https://create-react-app.dev/)
- [React Hooks](https://reactjs.org/docs/hooks-intro.html)

## 👥 Contributions

Contributions are welcome. Please open an issue or pull request for suggestions or improvements.

## 📄 License

This project is under the MIT license.

---

Developed with ❤️ using React
