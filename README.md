# Unit Converter

A web-based unit converter built with Node.js, Express, and EJS. Runs locally in your browser and supports length, weight, and temperature conversions.

Project URL: https://roadmap.sh/projects/unit-converter

## Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/git-o3/unit-converter.git
cd unit-converter
npm install
```

## Running the Web App

```bash
node server.js
```

Then open your browser and go to:

```
http://localhost:3000
```

## How to Use

The app has three converter pages, each accessible from the nav bar at the top:

**Length** — `http://localhost:3000`
**Weight** — `http://localhost:3000/weight`
**Temperature** — `http://localhost:3000/temperature`

On each page:
1. Enter the value you want to convert
2. Select the unit you are converting **from**
3. Select the unit you are converting **to**
4. Click **Convert**
5. The result appears below the form

## Supported Conversions

### Length
- Meter, Kilometer, Inch, Foot, Mile

### Weight
- Kilogram, Gram, Pound, Ounce

### Temperature
- Celsius, Fahrenheit

## Example

```
10 kilometer = 10000.00 meter
72 fahrenheit = 22.22 celsius
5 pound = 2267.96 gram
```

## How It Works

**Routing** — Express serves three GET routes (`/`, `/weight`, `/temperature`), each rendering the same `converter.ejs` template with a `type` variable that controls which unit options are shown in the dropdowns.

**Form submission** — When you click Convert, the form sends a POST request to `/convert` with the value, fromUnit, toUnit, and type as the body. A hidden `<input>` field carries the `type` back to the server so it knows which conversion logic to run.

**Conversion logic** — Length and weight use a base unit strategy: every value is first converted to a base unit (meters for length, kilograms for weight), then converted from that base to the target unit. This means adding a new unit only requires one new entry in the lookup table. Temperature uses direct formulas since it cannot use a simple multiplier.

**Rendering** — The server passes the result string back to the EJS template, which conditionally renders a result box only when a result exists.

## Tech Stack

- **Node.js** — runtime
- **Express v5** — server and routing
- **EJS** — server-side templating

## Requirements

- Node.js v18+

## License

MIT