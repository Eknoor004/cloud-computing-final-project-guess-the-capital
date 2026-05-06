# Guess the Capital

This project recreates the **Introduction to Cloud Computing** final project from the IBM DevOps and Software Engineering Professional Certificate.

It is a lightweight web app where users guess the capital city of a country from four options.

## Project files

- `index.html` - main web page
- `style.css` - app styling
- `script.js` - quiz logic
- `data.json` - country/capital quiz data
- `Dockerfile` - containerization for deployment with Nginx

## Run locally (Docker)

Build image:

```bash
docker build -t guess-the-capital .
```

Run container:

```bash
docker run -it -d -p 8080:80 guess-the-capital
```

Open in browser:

```text
http://localhost:8080
```

## IBM Cloud and Code Engine deployment steps

Build and tag for IBM Cloud Container Registry:

```bash
docker build . -t us.icr.io/${SN_ICR_NAMESPACE}/guess-the-capital
```

Push image:

```bash
docker push us.icr.io/${SN_ICR_NAMESPACE}/guess-the-capital
```

Create Code Engine app:

```bash
ibmcloud ce application create \
  --name guess-the-capital \
  --image us.icr.io/${SN_ICR_NAMESPACE}/guess-the-capital \
  --registry-secret icr-secret \
  --port 80
```

Optional status check:

```bash
ibmcloud ce application get --name guess-the-capital
```

## Notes

- This repository is intended as a public portfolio reconstruction of the certificate project.
- Deployment to IBM Cloud requires valid IBM Cloud credentials and configured CLI access.
