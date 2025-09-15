/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        
  layoutBg: '#F1F4F8',
  mainColor: '#E20F00',
  errorTextColor: '#FFB2AE',
  errorBg: '#FFF1F1',
  white: 'white',
  labelColor: '#3C4A56',
  secondaryColor: '#0386FF78',
  inactiveColor: '#A6A6A6',
  black: 'black',
  appColor: '#D70900',
  inputColor: '#CDCDCD',
  textColor: '#010918F7',
  subTitleColor: '#A6A6A6',
  otpInput: 'rgba(86, 103, 137, 0.26)',
  buttonBorder: 'rgba(215, 9, 0, 0.7)',
      }
    },
  },
  plugins: [],
}