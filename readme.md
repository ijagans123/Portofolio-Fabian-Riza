# Fabian Riza — Portfolio

Static personal portfolio for an Informatics student focused on networking, Linux, cloud and DevOps.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No dependencies or build command are required.

## Source

- `index.html`: semantic page structure, content and metadata
- `css/portfolio.css`: responsive layout, CSS celestial illustration and reduced-motion-aware hover treatments
- `js/portfolio.js`: progressive-enhancement mobile menu and project filters
- `favicon.png`: locally hosted favicon

The contact links point to the owner's email, WhatsApp and public GitHub profile. There is no form backend. Vercel Web Analytics uses its first-party script on the deployed site; it requires Web Analytics to be enabled in the Vercel project. Project illustrations are conceptual diagrams rather than screenshots or live monitoring data. Learning topics are distinguished from completed project work; the AWS EC2 lab is described as historical.

Deploy to Vercel as a static site. Review the preview from the redesign branch before merging to the production branch.
