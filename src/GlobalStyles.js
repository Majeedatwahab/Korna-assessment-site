
import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`

  body {
    margin: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
      Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue',
      sans-serif;
    background-color: #fff;
    color: #000;
  }

  h1, h2, h3, h4, h5, h6,  p, span, button, input {
    font-family: 'Inter', sans-serif;
   
  }

`;

export default GlobalStyles;
